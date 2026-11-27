# Team Launch Checklist

A small, static checklist for coordinating a team launch. Includes 16 tasks across Planning, Content, Approvals, and Launch day, with overall and per-section completion counts.

## Open locally

1. Download this repository using GitHub's **Code > Download ZIP**, then extract it, or clone the branch containing this app.
2. Open `launch-checklist/index.html` directly in your browser.
3. Check or uncheck tasks to update your launch progress.

No server, installation, build step, account, or internet connection is needed. Keep `index.html`, `styles.css`, and `app.js` together in the same folder.

## Saved progress

Progress is stored in your browser's local storage when you change a task. It is not uploaded to GitHub or synchronized with teammates. Each person tracks their own checklist.

For pages opened directly from disk, local-storage behavior depends on the browser. Use the same browser and file location to reopen your checklist. Private browsing, clearing browser data, or moving the folder may remove or separate saved progress. If storage is unavailable or saved data is invalid, the app displays a warning instead of claiming progress was saved.

## Customize

Edit task labels in `index.html`. Keep each checkbox ID unique and stable so existing saved progress still matches the tasks. Layout and colors are in `styles.css`; progress tracking is in `app.js`. If you remove or rename task IDs, change the version in `storageKey` to start a fresh checklist.
