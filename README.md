# SENTINEL — Security Operations Platform

SENTINEL is a React/Vite security operations workspace designed for demonstrating an end-to-end workflow: detection, alert review, assignment, response coordination, team communication, analytics and reporting. The interface uses local synthetic data and browser storage so it can run without a backend service.

## Requirements

- Node.js 18+
- npm 9+

## Run locally

```bash
npm install
npm run dev
```

The Vite development server prints the local URL in the terminal.

## Verify the project

```bash
npm run build
npm test
```

## Main workflow

1. Sign in with a selected workspace role.
2. Review the Overview command center.
3. Open Alerts and inspect records requiring attention.
4. Assign work or start a response workflow.
5. Use Operations to monitor active response work.
6. Use Team to message another participant.
7. The selected receiver sees the message in their notification list and received-message view.
8. Use Analytics and Reports to review the resulting workspace state.

## Local data

Authentication, theme preferences and team-message notifications are stored in `localStorage`. The application contains synthetic identities only; it does not connect to a production identity provider or security event source.

For local demonstration, the role credentials are defined in `src/App.jsx` rather than pre-filled into the sign-in form.

## Project structure

- `src/App.jsx` — application shell, navigation, workflows and interactive views
- `src/data.js` — synthetic workspace records and roles
- `src/domain/` — focused security-domain calculations used by the workspace
- `src/index.css` — responsive layout and component styling
- `tests/` — lightweight project checks

## License

Proprietary / UNLICENSED. This project is not distributed under an open-source license.
