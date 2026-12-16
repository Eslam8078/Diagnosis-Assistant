# Diagnosis Assistant

A responsive **React.js medical diagnosis assistant interface** designed around a simple user flow: authentication, diagnosis input, and results presentation.

## Features

- User authentication pages
- Diagnosis workflow and result pages
- Client-side routing with React Router
- Responsive UI with Bootstrap and React-Bootstrap
- English / Arabic switching built into the pages
- Reusable shared components and structured page organization
- No backend: the diagnosis result screen is a static placeholder

## Tech Stack

- **Frontend:** React 18, JavaScript
- **UI:** Bootstrap, React-Bootstrap
- **Routing:** React Router
- **HTTP:** Axios
- **Internationalization:** i18next
- **Tooling:** Create React App

## Project Structure

```text
src/
├── pages/
│   ├── Auth/
│   ├── Home/
│   ├── Diagnosis/
│   ├── Results/
│   └── Contact us/
├── shared/
│   ├── Header.js
│   ├── Footer.js
│   └── NotFound.js
├── assets/
├── App.js
└── Router.js
```

## Run Locally

```bash
npm install
npm start
```

Open **http://localhost:3000**.

## Production Build

```bash
npm run build
```

## Author

**Eslam Ayman**  
Full-Stack Web Developer
