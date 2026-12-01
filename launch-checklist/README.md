# Team Launch Checklist

A small, static checklist for a team launch, organized into **Planning**,
**Content**, **Approvals**, and **Launch day**. Check off the 12 tasks to track
overall readiness.

## Open locally

1. Clone this repository or download its ZIP from GitHub and extract it.
2. Open `launch-checklist/index.html` in your browser by double-clicking it.

No installation, build step, internet connection, or backend is required.
HTML, CSS, and JavaScript are all included in this folder.

If your browser restricts storage for local files, you can optionally serve the
folder with Python 3:

```sh
cd launch-checklist
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000>. Stop the server with Ctrl+C.

## Progress and privacy

Checks are saved with `localStorage` in this browser on this device. Uncheck a
task to mark it incomplete. A progress indicator updates immediately.
If saving or loading fails, the page displays an error message.

This is not a shared tracker: progress is not sent to GitHub or synchronized
with teammates. Clearing browser data removes progress. Moving the folder,
switching browsers, or switching between a local file and a local server may
use different storage.

## Customize

Edit the labels in `index.html` to fit your team's launch. Keep checkbox IDs
unique and stable so saved progress continues to match the same tasks.
The task total is calculated automatically. Update the initial progress text
and maximum in HTML if you change the number of tasks.

`styles.css` controls the responsive layout, and `app.js` handles progress and
local saving. The existing QA fixture dashboard elsewhere in the repository
is separate and unchanged by this app.
