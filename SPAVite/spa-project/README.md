# SPA Project

## Overview
This is a Single Page Application (SPA) built using modern JavaScript technologies. The application features functional routing with hash routing, three navigable pages (Home, About, Contact), a reusable navbar with an active page indicator, and a persistent global state for managing a counter.

## Features
- **Hash Routing**: Navigate between pages without full page reloads.
- **Three Pages**: 
  - **Home**: Displays the main content.
  - **About**: Provides information about the application or its creator.
  - **Contact**: Includes a form or contact information.
- **Reusable Navbar**: A navigation bar that highlights the active page.
- **Persistent Global State**: A counter that persists its value using localStorage.
- **Responsive Design**: Modern styling that adapts to different screen sizes.

## Project Structure
```
spa-project
├── public
│   └── index.html          # Main HTML file
├── src
│   ├── components          # Reusable components
│   │   ├── Navbar.js       # Navigation bar component
│   │   └── Counter.js      # Counter component
│   ├── pages               # Page components
│   │   ├── Home.js         # Home page component
│   │   ├── About.js        # About page component
│   │   └── Contact.js      # Contact page component
│   ├── router              # Routing setup
│   │   └── index.js        # Hash routing configuration
│   ├── state               # Global state management
│   │   └── globalState.js   # Context and provider for global state
│   ├── styles              # CSS styles
│   │   └── main.css        # Main stylesheet
│   └── main.js             # Entry point for the application
├── package.json            # npm configuration file
└── README.md               # Project documentation
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd spa-project
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Start the development server:
   ```
   npm run dev
   ```
5. Open your browser and navigate to `http://localhost:3000` to view the application.

## License
This project is licensed under the MIT License.