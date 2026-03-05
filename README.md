# React Food Order App

A full-stack food ordering application built with React and Node.js/Express. Browse available meals, add items to your cart, and place orders with customer details.

## Features

- 🍽️ Browse available meals from the backend
- 🛒 Shopping cart functionality with add/remove items
- 💳 Checkout process with customer information validation
- 📋 Order submission and management
- 🎨 Responsive and user-friendly interface
- 🔄 Context API for state management

## Project Structure

```
react-food-order-app/
├── frontend/                    # React frontend (Vite)
│   ├── src/
│   │   ├── components/         # React components
│   │   │   ├── UI/            # Reusable UI components (Button, Input, Modal)
│   │   │   ├── Cart.jsx
│   │   │   ├── CartItem.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Meals.jsx
│   │   │   ├── MealItem.jsx
│   │   │   └── ErrorComponent.jsx
│   │   ├── hooks/
│   │   │   └── useHttp.js     # Custom hook for HTTP requests
│   │   ├── store/
│   │   │   ├── CartContext.jsx
│   │   │   └── UserProgressContext.jsx
│   │   ├── utils/
│   │   │   └── formatting.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
└── backend/                     # Express backend
    ├── app.js
    ├── package.json
    ├── data/
    │   ├── available-meals.json
    │   └── orders.json
    └── public/
        └── images/
```

## Tech Stack

### Frontend
- **React** 19.2.4
- **Vite** - Fast build tool and dev server
- **Context API** - State management
- **CSS** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express** 5.2.1 - Web framework
- **Body Parser** - Middleware for parsing request bodies

## Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
cd react-food-order-app
```

2. Install frontend dependencies
```bash
npm install
```

3. Install backend dependencies
```bash
cd backend
npm install
cd ..
```

### Running the Application

**Terminal 1 - Start the backend server:**
```bash
cd backend
npm start
```
The backend will run on `http://localhost:3000`

**Terminal 2 - Start the frontend development server:**
```bash
npm run dev
```
The frontend will typically run on `http://localhost:5173`

### Building for Production

Build the frontend:
```bash
npm run build
```

This creates an optimized build in the `dist/` directory.

## Available Scripts

### Frontend
- `npm run dev` - Start development server with Vite
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

### Backend
- `npm start` - Start the Express server (from backend directory)

## API Endpoints

### GET /meals
Retrieves the list of available meals
```json
[
  {
    "id": "m1",
    "name": "Burger",
    "price": 12.99,
    "description": "..."
  }
]
```

### POST /orders
Submits a customer order
```json
{
  "order": {
    "items": [...],
    "customer": {
      "name": "John Doe",
      "email": "john@example.com",
      "street": "Main St 123",
      "postal-code": "12345",
      "city": "Springfield"
    }
  }
}
```

## State Management

The app uses React Context API for global state:

- **CartContext** - Manages shopping cart items and operations
- **UserProgressContext** - Tracks user progress (viewing cart, checkout modal, etc.)

## Components Overview

- **Header** - Top navigation and cart icon
- **Meals** - Display available meals from backend
- **MealItem** - Individual meal card with add-to-cart button
- **Cart** - Shopping cart modal
- **CartItem** - Individual item in cart
- **Checkout** - Form for customer information and order submission
- **ErrorComponent** - Error handling display
- **UI Components** - Reusable Button, Input, and Modal components

## Data Files

### available-meals.json
Contains the list of meals available for ordering

### orders.json
Stores submitted customer orders

## Notes

- The backend includes CORS headers to allow frontend requests
- Customer validation includes email format and required field checks
- The app uses React 19 with the module type
- Vite is configured for fast development experience

## License

ISC
