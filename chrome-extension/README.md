# GitHub Chat - Chrome Extension

A Chrome extension that adds a real-time chat widget to every GitHub repository page.

## Features
- Toggle chat with a button in the bottom-right corner
- Real-time messaging via Firebase Firestore
- Chat on any `github.com/*` page
- Delete your own messages
- Persistent display name (localStorage)
- Responsive design (full screen on mobile)

## Installation (Developer Mode)
1. Open `chrome://extensions` in Chrome
2. Enable "Developer mode" (top right)
3. Click "Load unpacked"
4. Select this `chrome-extension/` folder
5. Visit any GitHub repo page - the chat button appears in the bottom right

## How It Works
- **Content script** (`content.js`): Injects a toggle button and iframe into GitHub pages
- **Chat widget** (`chat-widget.html` + `chat-widget.js`): The chat UI running inside the iframe
- **Firebase Firestore**: Stores and syncs messages in real-time

## Technical Details
- Manifest V3 compliant
- No special permissions required
- Only activates on `https://github.com/*`
- Uses the existing `inquid-chat` Firebase project

## Files
| File | Purpose |
|------|---------|
| `manifest.json` | Extension manifest (V3) |
| `content.js` | Content script - injects UI into GitHub |
| `chat-widget.html` | Chat UI (loaded in iframe) |
| `chat-widget.js` | Chat logic and Firebase integration |
| `chat-widget.css` | Styles for toggle button and chat widget |
| `icon*.png` | Extension icons |

Closes #1
