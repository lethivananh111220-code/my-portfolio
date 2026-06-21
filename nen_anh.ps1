Add-Type -AssemblyName System.Drawing
$source = "d:\ANN\CV mine\Ảnh"
$dest = "d:\ANN\CV mine\Ảnh_nen"

Get-ChildItem -Path $source -Recurse -File | Where-Object { $_.Extension -match "^\.(jpg|jpeg|png|JPG|JPEG|PNG)$" } | ForEach-Object {
    $rel = $_.FullName.Substring($source.Length + 1)
    $outDir = Join-Path $dest (Split-Path $rel)
    if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Force -Path $outDir }
    $outFile = Join-Path $dest $rel

    try {
        $img = [System.Drawing.Image]::FromFile($_.FullName)
        $w = $img.Width
        $h = $img.Height
        if ($w -gt 1600) {
            $h = [math]::Round($h * (1600 / $w))
            $w = 1600
        }
        $bmp = New-Object System.Drawing.Bitmap($img, $w, $h)
        $bmp.Save($outFile, $img.RawFormat)
        $bmp.Dispose()
        $img.Dispose()
        Write-Host "Compressed: $rel"
    } catch {
        Write-Host "Failed to compress: $rel"
    }
}
