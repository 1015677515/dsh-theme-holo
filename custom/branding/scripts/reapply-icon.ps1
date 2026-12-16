# Re-apply the Holo icon to a freshly installed / updated DeepSeek Harness.
#
# DSH reinstall/update replaces DeepSeek Harness.exe, resources\icon.png and
# resources\tray.ico, and may reset the shortcuts' icon target, so the Holo
# artwork has to be stamped back on. Run this after an update; it works while
# the app is running (the running image is renamed aside first) and refuses to
# touch anything it cannot verify.
#
#   powershell -ExecutionPolicy Bypass -File reapply-icon.ps1
#   powershell -ExecutionPolicy Bypass -File reapply-icon.ps1 -Install E:\dsh
#
# Assets (relative to this script): ..\app-icon\holo-tileE.ico, holo-tray.ico,
# holo-tileE-512.png. rcedit-x64.exe is looked up beside this script, in %TEMP%,
# or on PATH; pass -Rcedit <path> to override.
param(
    [string]$Install = '',
    [string]$Icon = '',
    [string]$TrayIcon = '',
    [string]$PngIcon = '',
    [string]$Rcedit = ''
)

$ErrorActionPreference = 'Stop'

$assetDir = Join-Path (Split-Path -Parent $PSScriptRoot) 'app-icon'
if (-not $Icon) { $Icon = Join-Path $assetDir 'holo-tileE.ico' }
if (-not $TrayIcon) { $TrayIcon = Join-Path $assetDir 'holo-tray.ico' }
if (-not $PngIcon) { $PngIcon = Join-Path $assetDir 'holo-tileE-512.png' }

function Find-Rcedit {
    if ($Rcedit) { if (Test-Path $Rcedit) { return $Rcedit }; throw "rcedit not found: $Rcedit" }
    foreach ($c in @(
        (Join-Path $PSScriptRoot 'rcedit-x64.exe'),
        (Join-Path $env:TEMP 'rcedit-x64.exe')
    )) {
        if (Test-Path $c) { return $c }
    }
    $cmd = Get-Command 'rcedit-x64.exe', 'rcedit.exe' -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($cmd) { return $cmd.Source }
    throw 'rcedit-x64.exe not found; pass -Rcedit <path>. (npm: "npm pack rcedit", binary at package/bin/rcedit-x64.exe)'
}

function Find-Install {
    $candidates = @()
    if ($Install) { $candidates += $Install }
    $candidates += @(
        'E:\dsh',
        'E:\DEEPSEEK HARNESS',
        "$env:LOCALAPPDATA\Programs\DeepSeek Harness",
        "$env:ProgramFiles\DeepSeek Harness"
    )
    foreach ($c in $candidates) {
        if ($c -and (Test-Path (Join-Path $c 'DeepSeek Harness.exe'))) { return $c }
    }
    throw 'Could not find "DeepSeek Harness.exe"; pass -Install <dir>.'
}

$root = Find-Install
$res = Join-Path $root 'resources'
$exe = Join-Path $root 'DeepSeek Harness.exe'
$tray = Join-Path $res 'tray.ico'
$png = Join-Path $res 'icon.png'
Write-Host "install: $root"

$rc = Find-Rcedit
foreach ($need in @($Icon, $TrayIcon, $PngIcon, $rc)) {
    if (-not (Test-Path $need)) { throw "missing required file: $need" }
}

# 1. stamp the icon onto a copy next to the original (resources stay adjacent)
$patch = Join-Path $root '_holo_patch.exe'
Copy-Item -LiteralPath $exe -Destination $patch -Force
& $rc $patch --set-icon $Icon | Out-Null
if ($LASTEXITCODE -ne 0) { Remove-Item $patch -Force -ErrorAction SilentlyContinue; throw 'rcedit failed' }

# 2. verify the patched binary still executes before touching the real one
$probeOut = Join-Path $env:TEMP 'holo-probe.txt'
$env:ELECTRON_RUN_AS_NODE = '1'
$p = Start-Process -FilePath $patch -ArgumentList '-e', 'console.log(42)' -NoNewWindow -Wait -PassThru -RedirectStandardOutput $probeOut
Remove-Item Env:ELECTRON_RUN_AS_NODE -ErrorAction SilentlyContinue
$probe = Get-Content $probeOut -Raw -ErrorAction SilentlyContinue
Remove-Item $probeOut -Force -ErrorAction SilentlyContinue
if ($p.ExitCode -ne 0 -or $probe -notmatch '42') {
    Remove-Item $patch -Force -ErrorAction SilentlyContinue
    throw "patched exe failed its self-test (exit $($p.ExitCode)); original untouched"
}

# 3. swap, keeping the signed original for rollback (first run only)
$backup = Join-Path $root 'DeepSeek Harness.exe.orig'
if (-not (Test-Path $backup)) { Move-Item -LiteralPath $exe -Destination $backup -Force }
else { Remove-Item -LiteralPath $exe -Force }
Move-Item -LiteralPath $patch -Destination $exe -Force
Write-Host "exe patched (backup: $backup)"

# 4. tray + window icon PNG (back up once)
if (Test-Path $tray) {
    if (-not (Test-Path "$tray.orig")) { Copy-Item -LiteralPath $tray -Destination "$tray.orig" -Force }
    Copy-Item -LiteralPath $TrayIcon -Destination $tray -Force
    Write-Host 'tray icon replaced'
}
if (Test-Path $png) {
    if (-not (Test-Path "$png.orig")) { Copy-Item -LiteralPath $png -Destination "$png.orig" -Force }
    Copy-Item -LiteralPath $PngIcon -Destination $png -Force
    Write-Host 'window icon.png replaced'
}

# 5. shortcuts that launch this install
$sh = New-Object -ComObject WScript.Shell
$dirs = @(
    (Join-Path $env:APPDATA 'Microsoft\Windows\Start Menu\Programs'),
    (Join-Path $env:USERPROFILE 'Desktop'),
    (Join-Path $env:APPDATA 'Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar')
)
foreach ($dir in $dirs) {
    if (-not (Test-Path $dir)) { continue }
    foreach ($f in Get-ChildItem -Path $dir -Filter '*.lnk' -Recurse -ErrorAction SilentlyContinue) {
        $l = $sh.CreateShortcut($f.FullName)
        if ($l.TargetPath -eq $exe -or $l.TargetPath -like "$root\*") {
            $l.IconLocation = "$Icon,0"
            $l.Save()
            Write-Host "shortcut: $($f.FullName)"
        }
    }
}

& ie4uinit.exe -show
Write-Host 'done — fully quit and reopen DSH to see the new taskbar icon'
