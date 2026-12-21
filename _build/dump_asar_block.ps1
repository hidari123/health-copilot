$ErrorActionPreference = 'Stop'
$path = 'E:\minimax\MiniMax Code\resources\app.asar'
$start = 243110800
$len = 4200
$fs = [System.IO.File]::OpenRead($path)
[void]$fs.Seek($start, [System.IO.SeekOrigin]::Begin)
$buf = New-Object byte[] $len
$n = $fs.Read($buf, 0, $len)
$fs.Close()
$text = [System.Text.Encoding]::UTF8.GetString($buf, 0, $n)
Write-Output $text
