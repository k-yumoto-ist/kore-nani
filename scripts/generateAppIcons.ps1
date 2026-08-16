Add-Type -AssemblyName System.Drawing

$outputPath = Join-Path $PSScriptRoot '..\public\apple-touch-icon.png'
$bitmap = New-Object System.Drawing.Bitmap 180, 180
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$cream = [System.Drawing.ColorTranslator]::FromHtml('#fff9e9')
$coral = [System.Drawing.ColorTranslator]::FromHtml('#ff6f61')
$yellow = [System.Drawing.ColorTranslator]::FromHtml('#ffd84d')
$blue = [System.Drawing.ColorTranslator]::FromHtml('#45b7d1')
$ink = [System.Drawing.ColorTranslator]::FromHtml('#263238')

$graphics.Clear($cream)
$coralBrush = New-Object System.Drawing.SolidBrush $coral
$yellowBrush = New-Object System.Drawing.SolidBrush $yellow
$blueBrush = New-Object System.Drawing.SolidBrush $blue
$inkBrush = New-Object System.Drawing.SolidBrush $ink
$graphics.FillEllipse($coralBrush, 140, -18, 62, 62)
$graphics.FillEllipse($yellowBrush, 22, 22, 136, 136)
$graphics.FillEllipse($blueBrush, 17, 143, 20, 20)

$font = New-Object System.Drawing.Font([System.Drawing.FontFamily]::GenericSansSerif, 100, [System.Drawing.FontStyle]::Bold, [System.Drawing.GraphicsUnit]::Pixel)
$format = New-Object System.Drawing.StringFormat
$format.Alignment = [System.Drawing.StringAlignment]::Center
$format.LineAlignment = [System.Drawing.StringAlignment]::Center
$graphics.DrawString('?', $font, $inkBrush, (New-Object System.Drawing.RectangleF 22, 18, 136, 140), $format)

$bitmap.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
$format.Dispose()
$font.Dispose()
$inkBrush.Dispose()
$blueBrush.Dispose()
$yellowBrush.Dispose()
$coralBrush.Dispose()
$graphics.Dispose()
$bitmap.Dispose()
