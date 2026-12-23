$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$cs="$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
& $cs /nologo /codepage:65001 /target:winexe /platform:x64 /optimize+ /win32icon:app/ui/favicon.ico /out:app/EarDesk.exe /r:System.Web.Extensions.dll /r:app/Microsoft.Web.WebView2.Core.dll /r:app/Microsoft.Web.WebView2.WinForms.dll Desktop.cs Radio.cs
if($LASTEXITCODE){throw "Compilation failed"}
