# React + Vite

## Contact form email setup

The contact form posts to the Vercel serverless function in `api/contact.js`.
For Vercel deployments, add `EMAIL_USER` and `EMAIL_PASS` to the project's
Environment Variables. `EMAIL_USER` is the Gmail account that sends and receives
the messages; `EMAIL_PASS` should be that account's Google App Password, not its
regular password. Keep these values server-side and never add them to a `VITE_`
variable or commit them.

For local development, put the same values in an ignored `.env.local` file and
run the app with the Vercel CLI (`vercel dev`) so `/api/contact` is available.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
