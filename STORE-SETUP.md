# Store setup: music starts by itself every morning

The store device opens **https://dm.ringovinc.com/?store&autostart** when it starts. The page goes
full screen, keeps the screen awake, and plays mixes one after another without anyone pressing play.

## Windows PC or laptop (recommended)

1. Install Google Chrome.
2. Open Chrome once, go to mixcloud.com and **log in with the Mixcloud Premium account**
   (no ads between mixes). Close Chrome.
3. Copy `dm-store-start.bat` (in this repo) to the PC.
4. Press `Win + R`, type `shell:startup`, press Enter. Put a **shortcut** to `dm-store-start.bat`
   in the folder that opens. Now it runs every time Windows starts.
5. Windows settings:
   - Settings > System > Power: Screen and sleep → **Never** (when plugged in).
   - Settings > Accounts > Sign-in options: sign in automatically, or the PC waits at the login screen.
   - Optional: in the BIOS, "Restore on AC power loss" = On, and a smart plug or the
     BIOS wake timer to switch the PC on before opening time.
6. Set the volume once on the PC and on the amplifier. The page doesn't change the volume.

To leave the full-screen player: `Alt + F4`.

## Android tablet

1. Install **Fully Kiosk Browser** from Google Play.
2. Start URL: `https://dm.ringovinc.com/?store&autostart`
3. Settings > Web Content Settings: turn on **Autoplay videos** (allows sound without a tap).
4. Settings > Device Management: **Keep screen on**, **Launch on boot**.
5. Log in to mixcloud.com once inside Fully Kiosk with the Premium account.

## If the music doesn't start

The page shows a big **"Допрете за да започне музиката"** (tap to start) button after 10 seconds.
Tap it once. This happens when the browser blocks sound without a tap, for example if Chrome was
opened without the `dm-store-start.bat` file.

## Language

The page is in Macedonian. For English add `&lang=en` to the address.

## Licence reminder

Playing music to customers in a shop is a public performance. In North Macedonia that needs a
licence from ZAMP, whatever the source of the music.
