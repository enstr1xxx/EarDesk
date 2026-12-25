$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$cs="$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
& $cs /nologo /codepage:65001 /target:winexe /platform:x64 /out:app/Install.exe Install.cs
if($LASTEXITCODE){throw "Installer compilation failed"}
& $cs /nologo /r:System.IO.Compression.dll /r:System.IO.Compression.FileSystem.dll /codepage:65001 /target:winexe /platform:x64 /optimize+ /win32icon:app/ui/favicon.ico /out:app/EarDesk.exe /r:System.Web.Extensions.dll /r:app/Microsoft.Web.WebView2.Core.dll /r:app/Microsoft.Web.WebView2.WinForms.dll Desktop.cs Radio.cs Shell.cs Release.cs
if($LASTEXITCODE){throw "Compilation failed"}
