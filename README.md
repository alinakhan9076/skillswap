# SkillSwap – Skill Sharing Platform

A simple and responsive skill-sharing platform where students can discover skills they want to learn and skills they can teach to others.

## About the Project

SkillSwap is a web development project created as part of a Web Developer Assessment.

The platform aims to encourage students to share knowledge, explore new skills, and connect with other learners.

Users can explore different skills, search for specific skills, and submit their details along with the skills they can teach and want to learn.

## Features

- **Responsive Homepage:** A clean homepage introducing the purpose of SkillSwap.
- **Navigation Bar:** Easy navigation between website sections.
- **Skills Section:** Displays different skills with names and descriptions.
- **Search Functionality:** Search and filter skills by name.
- **Skill Submission Form:** Allows users to enter their name, a skill they can teach, and a skill they want to learn.
- **Confirmation Message:** Displays feedback after form submission.
- **Responsive Design:** Designed to work on desktop and mobile devices.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building reusable UI components |
| JavaScript | Implementing website functionality |
| Tailwind CSS | Styling and responsive layouts |
| HTML5 | Structuring website content |
| Vite | Development server and production build |
| Git | Version control |
| GitHub | Source code management |

## Project Structure

```text
SkillSwap/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── SkillsSection.jsx
│   │   ├── SkillForm.jsx
│   │   └── Footer.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

*Note: The structure above should match the actual files in the repository.*

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/alinakhan9076/skillswap
```

### 2. Navigate to the Project Folder

```bash
cd SkillSwap
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal to view the website.

### 5. Create Production Build

```bash
npm run build
```

The production-ready files will be generated inside the `dist` folder.

## Live Demo

**Live Website:** https://whimsical-faun-0bd86c.netlify.app

## Source Code

**GitHub Repository:** https://github.com/alinakhan9076/skillswap

## Deployment

The project is built using Vite and can be deployed as a static website using a hosting platform that supports React/Vite production builds.

Build command:

```bash
npm run build
```

Publish directory:

```text
dist
```

## Learning Outcomes

Through this project, I practised:

- Building reusable React components.
- Managing input values using React state.
- Implementing search and filtering functionality.
- Handling form submissions.
- Creating responsive layouts using Tailwind CSS.
- Using Git and GitHub for version control.
- Preparing a production build for deployment.

## Author

**Alina Khan**

Web Developer | React.js | JavaScript | Tailwind CSS

---

*SkillSwap – Share What You Know, Discover What You Can Learn.*