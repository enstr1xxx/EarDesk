Add-Type -AssemblyName System.Drawing
$stream=[IO.File]::Create((Join-Path $PSScriptRoot 'app/ui/favicon.ico'))
$writer=[IO.BinaryWriter]::new($stream)
$sizes=16,24,32,48,64,128,256
$writer.Write([int16]0)
$writer.Write([int16]1)
$writer.Write([int16]$sizes.Length)
$offset=6+16*$sizes.Length
$images=[Collections.Generic.List[byte[]]]::new()
foreach($n in $sizes){
 $img=[Drawing.Bitmap]::new($n,$n)
 $g=[Drawing.Graphics]::FromImage($img)
 $g.SmoothingMode='AntiAlias'
 $g.ScaleTransform($n/64.0,$n/64.0)
 $g.FillEllipse([Drawing.Brushes]::White,0,0,64,64)
 $p=[Drawing.Pen]::new([Drawing.Color]::Black,5.5)
 $p.StartCap='Round'
 $p.EndCap='Round'
 $g.DrawLine($p,14,30,14,35)
 $g.DrawLine($p,23,21,23,42)
 $g.DrawLine($p,32,26,32,50)
 $g.DrawLine($p,41,14,41,36)
 $g.DrawLine($p,50,24,50,28)
 $buf=[IO.MemoryStream]::new()
 $img.Save($buf,[Drawing.Imaging.ImageFormat]::Png)
 $images.Add($buf.ToArray())
 $writer.Write([byte]($n%256))
 $writer.Write([byte]($n%256))
 $writer.Write([int16]0)
 $writer.Write([int16]1)
 $writer.Write([int16]32)
 $writer.Write([int32]$buf.Length)
 $writer.Write([int32]$offset)
 $offset+=$buf.Length
 $buf.Dispose()
 $p.Dispose()
 $g.Dispose()
 $img.Dispose()
}
foreach($image in $images){$writer.Write($image)}
$writer.Dispose()
