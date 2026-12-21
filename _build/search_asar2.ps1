$ErrorActionPreference = 'Stop'
$path = 'E:\minimax\MiniMax Code\resources\app.asar'
$pats = @('website_watermark_free', 'watermark_free', 'site_settings', '站点设置', '去水印', 'watermark_membership', 'unpublish_action', 'site_name_required')
$fs = [System.IO.File]::OpenRead($path)
$sr = New-Object System.IO.StreamReader($fs, (New-Object System.Text.UTF8Encoding($false)), $true, 1048576)
$buf = New-Object char[] 4194304
$carry = ''
$base = 0
$hits = @{}
foreach ($p in $pats) { $hits[$p] = New-Object System.Collections.ArrayList }
while ($true) {
    $n = $sr.Read($buf, 0, $buf.Length)
    if ($n -le 0) { break }
    $text = $carry + [string]::new($buf, 0, $n)
    foreach ($p in $pats) {
        $idx = 0
        while ($true) {
            $i = $text.IndexOf($p, $idx, [System.StringComparison]::Ordinal)
            if ($i -lt 0) { break }
            if ($hits[$p].Count -lt 6) {
                $s = [Math]::Max(0, $i - 260)
                $len = [Math]::Min(520, $text.Length - $s)
                [void]$hits[$p].Add(('OFFSET=' + ($base + $i - $carry.Length) + ' :: ' + ($text.Substring($s, $len) -replace '\s+', ' ')))
            }
            $idx = $i + $p.Length
        }
    }
    $base += $n
    $carry = $text.Substring([Math]::Max(0, $text.Length - 300))
}
$sr.Close()
$fs.Close()
foreach ($p in $pats) {
    Write-Output ('===== ' + $p + ' =====')
    if ($hits[$p].Count -eq 0) { Write-Output '(no hit)' }
    foreach ($h in $hits[$p]) { Write-Output $h }
}
