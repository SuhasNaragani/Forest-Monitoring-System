# Update all category files to remove emojis

$files = @(
    @{name='DeforestationLandUse.js'; symbol='▼'; color='red-400'},
    @{name='PestDisease.js'; symbol='◉'; color='yellow-400'},
    @{name='TopographyTerrain.js'; symbol='▣'; color='cyan-400'},
    @{name='BiodiversityWildlife.js'; symbol='◈'; color='green-400'},
    @{name='SocioEconomic.js'; symbol='◐'; color='blue-400'},
    @{name='ClimateTrends.js'; symbol='◎'; color='purple-400'}
)

foreach ($file in $files) {
    $path = "d:\FOREST MONITORING\frontend\src\components\categories\$($file.name)"
    $content = Get-Content $path -Raw -Encoding UTF8
    
    # Remove all emoji icons from metrics
    $content = $content -replace "icon: '[^']*'", ""
    $content = $content -replace ', icon:', ''
    
    # Remove emoji display in cards
    $content = $content -replace '<span className="text-3xl block mb-2">\{m\.icon\}</span>', ''
    $content = $content -replace '<span className="text-3xl block mb-2">\{metric\.icon\}</span>', ''
    
    # Replace header emoji with symbol
    $content = $content -replace '<span className="text-6xl">[^<]+</span>', "<div className=`"text-6xl font-bold text-$($file.color)`">$($file.symbol)</div>"
    
    # Remove emojis from section titles
    $content = $content -replace '🗺️|📈|📊|🔥|💧|🌫️|🏗️|🦠|🏔️|🦜|🌍|⚙️|🌧️|🧪|🛰️|🌡️|🌲|🌾|🏞️|☀️|🪲|�|🧬|📉|🌊|🏙️|🛣️|🧭|🚨|🌱|🔍|💰|👥|🏭|⛏️|🌐|📡|🌤️|❄️|🌪️|💨|🔥', ''
    
    # Update metric card layout to remove icon display
    $content = $content -replace '(<motion\.div[^>]*>\s*)<span className="text-3xl block mb-2">\{[^}]+\}</span>\s*(<span className="text-2xl)', '$1<h3 className="font-bold text-white text-sm mb-2">{m.name || metric.name}</h3>$2'
    
    Set-Content $path $content -Encoding UTF8
}

Write-Host "All category files updated successfully!"
