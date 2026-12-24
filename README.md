# IT Shift — Virtual Workstation

A bilingual, browser-based IT support training simulator. ShiftWorks, its staff, assets and services are fictional.

## Features
- 14 service desk cases (4 interactive workbenches plus 10 guided diagnostic scenarios)
- Automatic ticket arrivals, fast simulated team chat, email, internal browser and terminal
- 4 independent technical labs
- English default, Arabic toggle; browser-local progress and restartable shifts

## Publish on GitHub Pages
1. Extract the ZIP. Keep the directory structure: index.html, workspace.js, cases.js, style.css, labs/, service-desk/.
2. Create a public repository called `it-shift` at https://github.com/new.
3. Upload the extracted files and both folders to the repository root (not the ZIP or an extra enclosing folder), and commit to main.
4. In Settings > Pages, select Deploy from a branch, then main and /(root), and Save.
5. After deployment finishes, open the URL displayed in Settings > Pages. For account malhosein and repository it-shift, the expected URL is https://malhosein.github.io/it-shift/.

## Run locally
With Python 3 installed, open a terminal in the extracted directory and run:
```sh
python -m http.server 8000
```
Open http://localhost:8000 in a browser. On some systems use `python3` instead. Use HTTP rather than opening index.html directly so same-origin browser storage and embedded apps work reliably. There is no build step, backend, API key, external service, or installation required for hosting.

## Data & limitations
All messages, device states and commands are simulated locally; no message reaches a real person. The service desk and chat are synchronized in the browser, not across users or devices. Browser storage retains progress; restarting the shift clears ticket results and conversations but preserves the four independent lab results. A new hosting origin starts with its own local storage. The timed arrivals operate while the page is active; browser throttling can affect timing in background tabs.
