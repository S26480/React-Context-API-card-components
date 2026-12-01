
# React Card Components using Context API

## Project Overview

This project is a responsive card component application built using React.js. It demonstrates the use of React Context API to share data between components without passing props through multiple component levels.

The application displays three reusable profile cards, each containing a person's name, email address and a button.

## Features

- Reusable Card and Button components.
- React Context API for centralized data sharing.
- `createContext()` to create a context.
- `Context.Provider` to share data across components.
- `useContext()` Hook to access shared data.
- JavaScript `map()` method to dynamically render multiple cards.
- Responsive layout for desktop, tablet and mobile devices.
- Hover effects for an improved user interface.

## Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- Vite

## Project Structure

```text
src/
│
├── components/
│   ├── card/
│   │   └── Card.jsx
│   │
│   └── button/
│       └── Button.jsx
│
├── context/
│   └── CardContext.jsx
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## React Concepts Implemented

### 1. Context API

Used React Context API to share card information across components without manually passing data through multiple levels.

### 2. Reusable Components

Created separate Card and Button components to maintain code reusability and organization.

### 3. useContext Hook

Used the `useContext()` Hook to access the shared card data inside the App component.

### 4. Dynamic Rendering

Used the JavaScript `map()` method to generate cards dynamically from an array of objects.

### 5. Responsive Design

Implemented CSS Grid and media queries to make the application responsive across different screen sizes.

## Installation and Setup

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the project folder

```bash
cd <your-project-folder>
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in the terminal to view the application in your browser.

## Learning Outcomes

Through this project, I gained practical experience in:

- Understanding React Context API.
- Creating and managing reusable components.
- Sharing data between components.
- Using React Hooks such as `useContext()`.
- Dynamically rendering components using JavaScript `map()`.
- Building responsive user interfaces using CSS.

## Author

**Sameeha**

LinkedIn: [Connect with me](https://www.linkedin.com/in/sameeha-a/)
