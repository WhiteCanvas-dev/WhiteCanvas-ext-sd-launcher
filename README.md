**English** | [日本語](README.ja.md)

# SD Launcher

Opens a web tool running on your computer, such as Stable Diffusion WebUI, in a tab inside WhiteCanvas. You can generate images and browse your library without leaving the app.

## What it does

- Opens the URL you set (by default `http://localhost:7860`) in a WhiteCanvas tab
- Adds the tool to the suggestions in the "Open URL tab" dialog

## How to use

- Right-click any item and choose ツール → "Open with this tool".
- Or right-click the "+" button on the tab bar and pick the tool from the suggestions in the "Open URL tab" dialog.

## Settings

Change these under Settings → Extension → SD Launcher.

| Setting | What it controls | Default |
|---|---|---|
| Launch URL | The address to open | `http://localhost:7860` |
| Tab name | The title of the tab, also used as the name in the suggestions | `Stable Diffusion` |

## Good to know

- The setting names and the ツール submenu stay in Japanese even when the app is in English.
- "Open with this tool" opens the same URL whichever item you right-click.
- After you change the settings, the "Open URL tab" suggestion is updated when you restart WhiteCanvas. "Open with this tool" uses the new settings right away.
- Addresses other than `localhost` also open. By default, a warning banner then appears at the top of the tab.

## Source

Start with `manifest.json` and `plugins/main.js`. It is a short example of opening a URL tab from an extension.
