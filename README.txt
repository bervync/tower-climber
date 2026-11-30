THE LONG CLIMB - how to put it online (free) and send it as a gift
==================================================================

1. Upload this whole folder to any static host. Easiest options:
   - Netlify Drop: go to app.netlify.com/drop and drag the folder in. You get a link immediately.
   - Cloudflare Pages or GitHub Pages also work (upload the same files).
2. Send the link. On an iPhone, open it in Safari, tap Share > Add to Home Screen.
   On Android, open it in Chrome and choose Install app / Add to Home screen.
   It then opens full screen with its own icon and keeps working offline.
3. It is played upright (portrait). Turned sideways, it asks you to turn the phone back.

Optional, makes it last forever: download
  https://unpkg.com/three@0.160.0/build/three.module.js
and save it in this folder as three.module.js. The game uses that copy when it is there,
otherwise it loads it from the internet the first time.

When you change any file, edit CACHE = 'long-climb-v1' in sw.js (v2, v3 ...) so phones refresh.
