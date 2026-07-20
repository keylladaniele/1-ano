$bytes = Get-Content -Path 'd:\ESTUDOS\2026\1-ano\src\assets\memories\carousel-1.png' -Encoding Byte -TotalCount 16
[System.BitConverter]::ToString($bytes)
