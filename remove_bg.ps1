Add-Type -AssemblyName System.Drawing
$img = [System.Drawing.Bitmap]::new('c:\Users\user\OneDrive\Documents\Assignment 1\images\logo.png')
$newImg = New-Object System.Drawing.Bitmap($img.Width, $img.Height, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($newImg)
$g.DrawImage($img, 0, 0)
$g.Dispose()
for ($x = 0; $x -lt $newImg.Width; $x++) {
    for ($y = 0; $y -lt $newImg.Height; $y++) {
        $pixel = $newImg.GetPixel($x, $y)
        if ($pixel.R -gt 180 -and $pixel.G -gt 180 -and $pixel.B -gt 180) {
            $newImg.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, 0, 0, 0))
        }
    }
}
$newImg.Save('c:\Users\user\OneDrive\Documents\Assignment 1\images\logo_transparent.png', [System.Drawing.Imaging.ImageFormat]::Png)
$newImg.Dispose()
$img.Dispose()
Write-Host 'Done - background removed and saved as logo_transparent.png'
