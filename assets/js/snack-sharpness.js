// Sharpen only the selected snack wrappers at their rendered size.
(() => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '0');
  svg.setAttribute('height', '0');
  svg.setAttribute('aria-hidden', 'true');
  svg.style.position = 'absolute';
  svg.innerHTML = `<defs>
    <filter id="elite-sharp" color-interpolation-filters="sRGB">
      <feConvolveMatrix order="3" kernelMatrix="0 -0.16 0 -0.16 1.64 -0.16 0 -0.16 0" preserveAlpha="true"/>
    </filter>
  </defs>`;
  document.body.append(svg);
  const style = document.createElement('style');
  style.textContent = `
    img:is([src$="/product-106-user.png"], [src$="/product-110-web.jpg"], [src$="/product-113-web.jpg"], [src$="/dag-dag-50g.webp"]) {
      filter: url(#elite-sharp) !important;
    }`;
  document.head.append(style);
})();
