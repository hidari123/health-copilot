$ErrorActionPreference = 'Stop'
$path = 'E:\minimax\MiniMax Code\resources\app.asar'
$pat = 'legacy_watermark_desktop_unavailable_description'
$before = 3000
$after = 1200
$fs = [System.IO.File]::OpenRead($path)
$sr = New-Object System.IO.StreamReader($fs, (New-Object System.Text.UTF8Encoding($false)), $true, 1048576)
$buf = New-Object char[] 4194304
$carry = ''
$done = $false
while (-not $done) {
    $n = $sr.Read($buf, 0, $buf.Length)
    if ($n -le 0) { break }
    $text = $carry + [string]::new($buf, 0, $n)
    $i = $text.IndexOf($pat, [System.StringComparison]::Ordinal)
    if ($i -ge 0) {
        $s = [Math]::Max(0, $i - $before)
        $len = [Math]::Min($before + $after, $text.Length - $s)
        Write-Output $text.Substring($s, $len)
        $done = $true
    }
    $carry = $text.Substring([Math]::Max(0, $text.Length - 3200))
}
$sr.Close()
$fs.Close()
if (-not $done) { Write-Output '(no hit)' }
