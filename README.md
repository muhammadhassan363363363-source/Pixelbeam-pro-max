# Pixel Beam Studio — GitHub Actions APK & Windows Setup Installer

Is package mein aapka updated **Pixel Beam Studio** (`www/index.html`), **OpenPixel AI Companion** (`backend/openpixel_ai_agent.py`), Electron desktop wrapper, Capacitor Android config, app icons, aur GitHub Actions workflow (`.github/workflows/build-apk-exe.yml`) shamil hain.

## Build Kaise Karein (3 Steps)
1. Is ZIP ko unzip karein aur saari files (including `.github/workflows/build-apk-exe.yml`) apni GitHub repository ke `main` branch par push/upload karein.
2. GitHub repo mein **Actions** tab kholein — **Build Android APK & Windows Setup Installer** workflow automatic start ho jayega (ya **Run workflow** button se manual run karein).
3. Build complete hone par **Artifacts** section se dono files download karein:
   - `PixelBeamStudio-Android-APK` (`PixelBeamStudio-debug.apk`)
   - `PixelBeamStudio-Windows-Installer` (`PixelBeamStudio-Setup-1.0.0-x64.exe` + `PixelBeamStudio-Portable-1.0.0-x64.exe`)
