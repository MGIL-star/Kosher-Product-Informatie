"""Re-encode public packshots at their existing URLs. Originals stay in Git."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
import json
from pathlib import Path
import re
import subprocess
from tempfile import NamedTemporaryFile

import numpy as np
from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
PACKSHOT = re.compile(r"^(?:assets/images|(?:meter-[^/]+|koeling-schap-[12]|diepvries-schap-[123])/images)/")
PROTECTED = re.compile(r"(original|origineel|bronfoto|source|raw|barcode|(?:^|[-_/])qr(?:[-_. /]|$)|achteretiket|keurmerk)", re.I)
FORMATS = {".webp": "WEBP", ".jpg": "JPEG", ".jpeg": "JPEG", ".png": "PNG"}
MAX_EDGE = 1600
MIN_SAVING = 0.05


def measure(reference, image):
    a = np.asarray(reference.convert("RGBA"), dtype=np.int16)
    b = np.asarray(image.convert("RGBA"), dtype=np.int16)
    if not np.array_equal(a[:, :, 3], b[:, :, 3]):
        return None
    alpha = a[:, :, 3:4].astype(np.float32) / 255
    rgb = a[:, :, :3] * alpha + 255 * (1 - alpha)
    delta = (a[:, :, :3] - b[:, :, :3]) * alpha
    squared = (delta ** 2).mean(axis=2)
    # Guard the small text as well as overall appearance. Large white margins
    # must not hide concentrated errors in the label or a changed package edge.
    h, w = squared.shape
    tile = 32
    tiles = squared[:h // tile * tile, :w // tile * tile]
    tiles = tiles.reshape(h // tile, tile, w // tile, tile).mean(axis=(1, 3))
    luma = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    edge = (np.abs(np.diff(luma, axis=1, prepend=luma[:, :1])) >= 16) | (
        np.abs(np.diff(luma, axis=0, prepend=luma[:1, :])) >= 16
    )
    luma_error = delta @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    edge_rmse = np.sqrt(np.mean(luma_error[edge] ** 2)) if edge.any() else 0
    return {
        "rgbRmse": float(np.sqrt(squared.mean())),
        "detailRmse": float(np.sqrt(np.percentile(tiles, 99))) if tiles.size else 0,
        "edgeLumaRmse": float(edge_rmse),
    }


def acceptable(metrics):
    return metrics and metrics["rgbRmse"] <= 2.8 and metrics["detailRmse"] <= 5.2 and metrics["edgeLumaRmse"] <= 3.4


def display_image(image):
    preview = image.copy()
    preview.thumbnail((720, 720), Image.Resampling.LANCZOS)
    return preview


def encode(image, image_format, options):
    output = BytesIO()
    image.save(output, format=image_format, **options)
    return output.getvalue()


def replace_image(path, data):
    with NamedTemporaryFile(dir=path.parent, delete=False) as pending:
        temporary = Path(pending.name)
        try:
            pending.write(data)
            pending.close()
            temporary.replace(path)
        finally:
            temporary.unlink(missing_ok=True)


def compress(relative, apply, lossless_resize):
    path = ROOT / relative
    old = path.stat().st_size
    outcome = {"path": relative, "originalBytes": old, "bytes": old}
    with Image.open(path) as source:
        image_format = source.format
        if image_format != FORMATS[path.suffix.lower()] or getattr(source, "n_frames", 1) != 1:
            return outcome
        if source.mode not in ("RGB", "RGBA") or source.getexif().get(274, 1) != 1:
            return outcome
        original = source.copy()
        profile = source.info.get("icc_profile")
        metadata = {"icc_profile": profile} if profile else {}
    image = original.copy()
    opaque = "A" not in image.mode or image.getchannel("A").getextrema() == (255, 255)
    edge = 1080 if lossless_resize else MAX_EDGE
    if lossless_resize and (not opaque or image_format == "JPEG" or max(image.size) <= edge):
        return outcome
    if max(image.size) > edge and opaque:
        image.thumbnail((edge, edge), Image.Resampling.LANCZOS)
    if image_format == "WEBP":
        settings = ([{"lossless": True, "quality": 90, "method": 4, "exact": True}] if lossless_resize
                    else [{"quality": q, "method": 4, "exact": True} for q in (94, 97, 100)])
    elif image_format == "JPEG":
        settings = [{"quality": q, "subsampling": 0, "optimize": True} for q in (94, 97)]
    else:
        settings = [{"optimize": True}]
        # Re-saving a small PNG rarely saves enough to justify the work.
        with Image.open(path) as source:
            if source.size == image.size:
                return outcome
    for options in settings:
        data = encode(image, image_format, metadata | options)
        if len(data) >= old * (1 - MIN_SAVING):
            continue
        with Image.open(BytesIO(data)) as decoded:
            metrics = measure(image, decoded)
            preview = display_image(decoded)
            preview_metrics = measure(original.resize(preview.size, Image.Resampling.LANCZOS), preview)
        if not metrics or metrics["edgeLumaRmse"] > 3.4 or not acceptable(preview_metrics):
            continue
        outcome.update(bytes=len(data), originalDimensions=original.size, dimensions=image.size,
                       native=metrics, display=preview_metrics)
        if apply:
            replace_image(path, data)
        break
    return outcome


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path, help="One published relative file path per line")
    parser.add_argument("--report", type=Path, required=True)
    parser.add_argument("--apply", action="store_true")
    parser.add_argument("--lossless-resize", action="store_true", help="Try a smaller losslessly encoded PNG or WebP")
    parser.add_argument("--sample", type=int)
    args = parser.parse_args()
    tracked = set(subprocess.check_output(
        ["git", "ls-files", "-z"], cwd=ROOT, encoding="utf-8"
    ).split("\0"))
    candidates = [
        path for path in set(args.manifest.read_text(encoding="utf-8").splitlines())
        if path in tracked and PACKSHOT.match(path) and not PROTECTED.search(path)
        and Path(path).suffix.lower() in FORMATS and (ROOT / path).stat().st_size >= 100_000
    ]
    candidates.sort(key=lambda path: (-(ROOT / path).stat().st_size, path))
    if args.sample:
        candidates = candidates[:args.sample]
    with ThreadPoolExecutor(max_workers=5) as pool:
        results = list(pool.map(lambda relative: compress(relative, args.apply, args.lossless_resize), candidates))
    changed = [p for p in results if p["bytes"] < p["originalBytes"]]
    report = {
        "examined": len(results),
        "optimized": len(changed),
        "savedBytes": sum(p["originalBytes"] - p["bytes"] for p in changed),
        "files": changed,
    }
    args.report.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({k: v for k, v in report.items() if k != "files"}), flush=True)


if __name__ == "__main__":
    main()
