# BioDeck 

BioDeck is a full-stack **link-in-bio platform** where users can create a personal profile page and manage their important links (like Portfolio, GitHub, LinkedIn, etc.) in one place.

Built using **Next.js (frontend)** and **Node.js + Express + MongoDB (backend)** with JWT authentication.

---

##  Live Features

- User authentication (Signup / Login)
- JWT-based protected routes
- Create personal profile page
- Add / Edit / Delete links
- Public shareable profile pages
- Responsive UI with modern dark theme

---

##  Tech Stack

### Frontend (Client)
- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

### Backend (Server)
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT Authentication
- bcrypt.js

---

##  Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/biodeck.git
cd biodeck
```

---

### 2. Install Dependencies

#### Frontend
```bash
cd client
npm install
```

#### Backend
```bash
cd ../server
npm install
```

---

##  Environment Variables

Create a `.env` file inside the `server/` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

---

##  Run the Project

### Start Backend Server
```bash
cd server
npm run dev
```

Server runs at:
```
http://localhost:5000
```

---

### Start Frontend

Open a new terminal:

```bash
cd client
npm run dev
```

Frontend runs at:
```
http://localhost:3000
```

---

##  API Endpoints

### Authentication
- POST /api/signup → Create user
- POST /api/login → Login user

### Profile
- GET /api/profile → Get logged-in user data

### Links
- POST /api/add-link → Add new link
- PUT /api/edit-link/:id → Edit link
- DELETE /api/delete-link/:id → Delete link

### Public Profile
- GET /api/user/:name → Get public user profile

---

##  Authentication

- Uses JWT stored in localStorage
- Protected routes require Authorization header

---
