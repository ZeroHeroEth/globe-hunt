# Globe Hunt (offline version)

A hot-and-cold country guessing game that works with no internet after its first load.

## Put it online (GitHub Pages)

1. Create a new public GitHub repo, for example `globe-hunt`.
2. Upload everything in this folder to the repo's root, keeping the `lib`, `fonts` and `icons` folders.
3. In the repo, go to **Settings → Pages**, set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then **Save**.
4. After a minute or two it's live at `https://<your-username>.github.io/globe-hunt/`.

## Install it on the iPad

1. With the iPad on Wi-Fi, open the link in **Safari** and wait for the globe to appear (one time only).
2. Tap **Share → Add to Home Screen**.
3. From then on it opens from the home screen with no internet.

## Updating later

Change the files, then raise the version in `sw.js` (`globe-hunt-v1` → `globe-hunt-v2`) so the iPad picks up the new copy. The iPad needs Wi-Fi once to get the update; open the game, close it, and open it again.

Tickets and unlocks are saved on the iPad, not online. Deleting the home screen icon or clearing Safari's website data erases them.
