$brainDir = "C:\Users\MidnaKey\.gemini\antigravity-ide\brain\deb929f5-56ef-4e2d-b10d-91d7c5285a8b"
$destDir = "d:\ESTUDOS\2026\1-ano\public\images\memories"
New-Item -ItemType Directory -Force -Path $destDir | Out-Null
$files = Get-ChildItem -Path "$brainDir\media__*.*" | Sort-Object LastWriteTime | Select-Object -Last 9
$i = 1
$results = @()
foreach ($file in $files) {
    $ext = $file.Extension
    $destFile = "carousel-$i$ext"
    $dest = Join-Path -Path $destDir -ChildPath $destFile
    Copy-Item $file.FullName -Destination $dest
    $results += "/images/memories/$destFile"
    $i++
}
$results | ConvertTo-Json
