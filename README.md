# Ear Desk

A Windows desktop controller for Nothing and CMF headphones, by **ENSTERRR**. It connects directly to paired devices over Bluetooth Classic RFCOMM. The interface runs locally in WebView2 and supports English and Polish.

**[Download the Windows x64 release](https://github.com/enstr1xxx/EarDesk/releases/latest)**

## Getting started

1. Extract the entire release ZIP. Open `app\EarDesk.exe` and keep the accompanying files together.
2. Connect your headphones to Windows. Close any other app controlling the same device.
3. Choose a matching model and Bluetooth device, then select **Connect**. Use **Preview offline** to explore the interface without hardware.

Windows 10 or 11 x64, .NET Framework 4.8, Microsoft Edge WebView2 Runtime and Bluetooth Classic are required. The executable is unsigned. See [START.txt](START.txt) for instructions in English and Polish.

## Features

- System tray battery status, optional startup with Windows and low battery alerts
- In-app update checks and SHA-256 verification of Windows x64 downloads
- Automatic colour and hardware profile detection on devices that report a known Fast Pair ID
- Battery levels, ANC strength, transparency and spatial audio
- EQ, bass enhancement, low latency and dual connection
- Gesture mapping, ear tip fit test and earbud search
- 21 model profiles with 79 variants. Availability depends on hardware and firmware.

Remove both earbuds before using the search tone. Firmware updates remain in the mobile application.

Ear Desk includes model-specific product images and uses system fonts. See [third-party notices](licenses/NOTICES.txt) for licensing details. Close the window to keep Ear Desk running. Right-click the tray icon and choose **Exit** to quit. Use **Settings** to change startup, notifications and updates. The application stores WebView preferences locally under `%LOCALAPPDATA%\EarDesk`.

## Build and test

Run the following from the repository root in Windows PowerShell with the .NET Framework compiler installed. The WebView2 SDK runtime libraries are included.

```powershell
.\build.ps1
node test.cjs
```

The optional offline tests require Node.js 20 or newer. They validate model routing, asset coverage, command framing and packet handling. They do not certify every device. Run `node art.cjs` to regenerate optional schematic alternatives and interface icons and `.\icon.ps1` to regenerate the icon.

## Licensing

Independent project, unaffiliated with Nothing Technology Limited. Device names identify compatible products. See [LICENSE](LICENSE) and [third-party notices](licenses/NOTICES.txt).
