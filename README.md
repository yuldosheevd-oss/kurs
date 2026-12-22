# kurs

After Effects va Premiere Pro bilan Reels montaj uchun shablonlar va skriptlar.

## Muhit

- Adobe After Effects 2027 (27.0.0)
- Adobe Premiere Pro 2027 (27.0.0)
- aerender 27.0

## templates/reels-test

2 soniyalik 1080×1920, 30 fps test kompozitsiyasi (`ReelsTest`): fon va pastdan ko'tariladigan matn.

- `make_test.jsx`: loyihani noldan yaratib, yonidagi `reels_test.aep` ga saqlaydi.
- `reels_test.aep`: tayyor loyiha.

Loyihani qayta yaratish:

```bash
osascript -e "tell application \"/Applications/Adobe After Effects 2027/Adobe After Effects 2027.app\" to DoScriptFile \"$PWD/templates/reels-test/make_test.jsx\""
```

aerender bilan render:

```bash
"/Applications/Adobe After Effects 2027/aerender" -project "$PWD/templates/reels-test/reels_test.aep" -comp ReelsTest -OMtemplate "H.264 - Match Render Settings - 15 Mbps" -output "$PWD/reels_test.mp4"
```
