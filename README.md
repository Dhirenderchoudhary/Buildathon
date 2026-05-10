# Dhirender's Voyage

A premium expedition planning platform crafted by **Dhirender Choudhary**.

## Project Structure

- `frontend/`: React + Vite frontend application.
- `backend/`: Node.js + Express backend server.

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB Atlas account (or local MongoDB)
- Clerk account for authentication

### Installation

1. Clone the repository.
2. Install dependencies for both frontend and backend:

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### Environment Setup

#### Backend (`backend/.env`)

```env
PORT=3000
MONGODB_URI=your_mongodb_uri
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLIENT_URL=http://localhost:5173
```

#### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:3000
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
```

### Running Locally

To run the project locally, you need to start both the backend and frontend servers.

#### Start Backend

```bash
cd backend
npm run dev
```

#### Start Frontend

```bash
cd frontend
npm run dev
```

## Links

- **Live Demo**: [buildathon-gray.vercel.app](https://buildathon-gray.vercel.app/)
- **Repository**: [github.com/Dhirenderchoudhary/Buildathon](https://github.com/Dhirenderchoudhary/Buildathon)
- **Portfolio**: [inapp.app/dhirender](https://inapp.app/dhirender)
