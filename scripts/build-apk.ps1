# Build Script: Sync Web Assets & Compile AusomeLearner.apk (run when ready for Android build)
$ErrorActionPreference = "Stop"

$ProjectDir = "C:\Users\Meeko\ausome-learner-app"
$WebDir = Join-Path $ProjectDir "web"
$AndroidDir = Join-Path $ProjectDir "android"
$AssetsTarget = Join-Path $AndroidDir "app\src\main\assets"
$GradleBin = "C:\Users\Meeko\multiplication-table-app\tools\gradle-8.5\bin\gradle.bat"
$SdkRoot = "C:\Users\Meeko\AppData\Local\Android\Sdk"

$env:ANDROID_HOME = $SdkRoot
$env:ANDROID_SDK_ROOT = $SdkRoot

Write-Host "=== 1. Syncing Web Assets into Android App ===" -ForegroundColor Cyan
if (Test-Path $AssetsTarget) {
    Remove-Item -Recurse -Force $AssetsTarget
}
New-Item -ItemType Directory -Force -Path $AssetsTarget | Out-Null

Copy-Item -Path "$WebDir\*" -Destination $AssetsTarget -Recurse -Force
Write-Host "Web assets synchronized to $AssetsTarget" -ForegroundColor Green

Write-Host "=== 2. Compiling Android APK ===" -ForegroundColor Cyan
Push-Location $AndroidDir
try {
    & $GradleBin assembleDebug --no-daemon --stacktrace
} finally {
    Pop-Location
}

$ApkSource = Join-Path $AndroidDir "app\build\outputs\apk\debug\app-debug.apk"
$FinalApk = Join-Path $ProjectDir "AusomeLearner.apk"

if (Test-Path $ApkSource) {
    Copy-Item -Path $ApkSource -Destination $FinalApk -Force
    $size = (Get-Item $FinalApk).Length / 1MB
    Write-Host "`nSUCCESS! AusomeLearner.apk compiled successfully!" -ForegroundColor Green
    Write-Host "Location: $FinalApk" -ForegroundColor Yellow
    Write-Host ("Size: {0:N2} MB" -f $size) -ForegroundColor Yellow

    if (Get-Command rclone -ErrorAction SilentlyContinue) {
        Write-Host "`n=== 3. Uploading AusomeLearner.apk to Google Drive ===" -ForegroundColor Cyan
        $DriveFolderId = "1m11CsqLNvv_WlncmGip7QptXDyFjMZdj"
        rclone copy $FinalApk "gdrive:" --drive-root-folder-id=$DriveFolderId --drive-chunk-size 128M --drive-upload-cutoff 128M --retries 5 --low-level-retries 5 -v
        if ($LASTEXITCODE -eq 0) {
            Write-Host "Uploaded AusomeLearner.apk directly to Google Drive folder!" -ForegroundColor Green
        } else {
            Write-Warning "Google Drive upload returned exit code $LASTEXITCODE"
        }
    }
} else {
    Write-Error "APK file was not found at $ApkSource"
}
