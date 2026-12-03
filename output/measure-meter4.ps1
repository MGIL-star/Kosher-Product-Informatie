Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies @([System.Drawing.Bitmap].Assembly.Location,[System.Drawing.Color].Assembly.Location,(Join-Path $PSHOME 'System.Private.Windows.GdiPlus.dll'),(Join-Path $PSHOME 'System.Private.Windows.Core.dll')) -TypeDefinition @'
using System;
using System.Drawing;
public static class ProductBounds {
 public static int[] Measure(string path) {
  using(var b = new Bitmap(path)) {
   int left=b.Width,top=b.Height,right=0,bottom=0;
   for(int y=0;y<b.Height;y++) for(int x=0;x<b.Width;x++) {
    var c=b.GetPixel(x,y);
    if(c.A>128 && Math.Min(c.R,Math.Min(c.G,c.B))<235) {
     left=Math.Min(left,x);top=Math.Min(top,y);right=Math.Max(right,x);bottom=Math.Max(bottom,y);
    }
   }
   left=Math.Max(0,left-2);top=Math.Max(0,top-2);right=Math.Min(b.Width-1,right+2);bottom=Math.Min(b.Height-1,bottom+2);
   return new int[]{b.Width,b.Height,left,top,right-left+1,bottom-top+1};
  }
 }
}
'@
$ids = @(4,6,7,8,19,20,21,22,24,25)
$frames = @{}
foreach($id in $ids) {
 $name = "product-$id.png"
 if($id -eq 6){$name='product-6-right.png'}
 if($id -eq 25){$name='product-25-left.png'}
 $relative = "assets/images/meter-4/shadowless-20261203/$name"
 $size = [ProductBounds]::Measure((Join-Path (Get-Location) $relative))
 $ratio = $size[4]/[double]$size[5]
 if($id -in @(7,19,20,21)){$ratio=0.7231298366294067}
 $frames["$id"] = @{image="../$relative"; imageFrame=@{x=$size[2]/[double]$size[0];y=$size[3]/[double]$size[1];width=$size[4]/[double]$size[0];height=$size[5]/[double]$size[1];aspectRatio=$ratio}}
}
$frames | ConvertTo-Json -Depth 5 | Set-Content -Encoding utf8 output/meter4-shadowless-frames.json
