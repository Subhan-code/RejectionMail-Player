# Rejection Sound Player Extension

A straightforward Chrome extension that plays a dramatic "FAAAAH" (or similar generated tone) sound whenever you open a rejection email in Gmail.

## Installation

1. Open Google Chrome.
2. Go to `chrome://extensions/` in your address bar (or Menu > Extensions > Manage Extensions).
3. Enable **Developer mode** using the toggle switch in the top right corner.
4. Click the **Load unpacked** button.
5. Select this folder (`rejection-sound-extension`).
6. Ensure the extension is enabled and active.

## Usage

1. Go to your Gmail tab (`mail.google.com`).
2. Read your emails as usual.
3. If the text contains common rejection phrases (e.g., "move forward with other candidates", "unfortunately, we"), the `faaaah.wav` sound will play automatically!

### How it works
The extension relies on a content script (`content.js`) that safely observes the open email's text in your browser. It does not send your data to any servers; everything happens locally on your computer.

### Customizing the Sound
You can replace the `faaaah.wav` file in this directory with any other `.wav` file of your choosing. Just ensure the filename stays the same, or update `manifest.json` and `content.js` to point to the new filename.
