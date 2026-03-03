$files = @('AirAtmosphere.js','DeforestationLandUse.js','PestDisease.js','TopographyTerrain.js','BiodiversityWildlife.js','SocioEconomic.js','ClimateTrends.js')
$path = "d:\FOREST MONITORING\frontend\src\components\categories\"

foreach($file in $files) {
    $fullPath = Join-Path $path $file
    $content = Get-Content $fullPath -Raw
    $content = $content -replace 'pt-32\\u0022>', 'pt-32">'
    $content | Out-File $fullPath -NoNewline -Encoding UTF8
    Write-Host "Fixed $file"
}
