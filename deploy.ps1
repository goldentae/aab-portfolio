$output = vercel --prod 2>&1
$output | ForEach-Object { Write-Host $_ }
$match = ($output | Select-String "Production\s+https://(\S+)").Matches
if ($match.Count -gt 0) {
    $url = $match[0].Groups[1].Value
    Write-Host "`nPinning alias..." -ForegroundColor Cyan
    vercel alias set $url armandbarrios-portfolio.vercel.app
} else {
    Write-Host "Could not find deployment URL in output." -ForegroundColor Red
}
