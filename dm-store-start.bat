@echo off
rem Opens the dm in-store music player full screen and starts playing without a tap.
rem Put a shortcut to this file in shell:startup (see STORE-SETUP.md).
rem Waits 20 seconds after Windows starts so the network is up.
timeout /t 20 /nobreak >nul
start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --kiosk --autoplay-policy=no-user-gesture-required --no-first-run --disable-session-crashed-bubble "https://dm.ringovinc.com/?store&autostart"
