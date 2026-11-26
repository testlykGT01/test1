# Team Launch Checklist

A small, static checklist for coordinating a team launch. It includes Planning,
Content, Approvals, and Launch day, with three tasks in each section and a live
completion counter.

## Open locally

1. Clone or download this repository.
2. Open `launch-checklist/index.html` in your browser (double-click the file).

No server, package installation, build step, account, or network connection is
required. The app uses only local HTML, CSS, and JavaScript files.

## Use the checklist

- Check or uncheck tasks to update the completion counter.
- Progress is saved automatically using browser `localStorage`.
- Progress belongs to this browser and browser profile; it is not synced to
  GitHub or shared with teammates. Moving the files or switching browsers may
  use different storage. Some browsers restrict storage for local files.
- If storage is unavailable or saved data is invalid, the page displays an
  error. You can still use the checklist for the current session.
- To start over, uncheck the completed tasks.

Edit task labels in `index.html` to tailor the checklist to your team. Keep task
IDs unique and stable so previously saved progress remains associated with the
right tasks.

## Quick check

Open the page, check a task, and confirm the counter reads `1 of 12 complete`.
Reload to verify it stays checked when browser storage is available. Uncheck it
and confirm the counter returns to `0 of 12 complete`. On a narrow screen the
four sections stack into a single column.
