# AppointMed — Online Appointment System

A full-stack three-tier web application for booking and managing doctor appointments online. Built with **React JS**, **Express JS**, and **MongoDB**.

---

## 📋 Project Description

AppointMed allows patients to register, browse doctors by specialization, book appointments, and manage their bookings. Admins can manage doctors and oversee all appointments from a dedicated dashboard.

---

## ✨ Features

### Patient
- Register and log in securely (JWT authentication)
- Browse all available doctors with search and filter
- View doctor profiles (specialization, fee, schedule, bio)
- Book appointments with date & time slot selection
- View, cancel, and delete personal appointments
- Update personal profile

### Admin
- Admin dashboard with live stats (total/pending/confirmed/completed/cancelled appointments)
- Add, edit, and delete doctor records
- View all appointments with filter by status and date
- Confirm, complete, or cancel any appointment

### General
- Fully responsive design (mobile & desktop)
- Real-time form validation with error messages
- Toast notifications for all actions
- Meaningful API responses and HTTP status codes
- Role-based access control (patient vs admin)
- Double-booking prevention

---

## 🛠️ Technologies Used

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React JS 18, React Router v6, Axios, React Toastify |
| Backend   | Node.js, Express JS               |
| Database  | MongoDB with Mongoose ODM         |
| Auth      | JWT (JSON Web Tokens), bcryptjs   |
| Validation| express-validator                 |

---

## 📁 Folder Structure

```
appointment-system/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── doctorController.js
│   │   └── appointmentController.js
│   ├── middleware/
│   │   └── authMiddleware.js   # JWT protect + adminOnly
│   ├── models/
│   │   ├── User.js
│   │   ├── Doctor.js
│   │   └── Appointment.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── doctorRoutes.js
│   │   └── appointmentRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── layout/
    │   │       └── Navbar.js
    │   ├── context/
    │   │   └── AuthContext.js  # Global auth state
    │   ├── pages/
    │   │   ├── Home.js
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── Doctors.js
    │   │   ├── DoctorDetail.js
    │   │   ├── BookAppointment.js
    │   │   ├── MyAppointments.js
    │   │   ├── Profile.js
    │   │   ├── AdminDashboard.js
    │   │   ├── AdminDoctors.js
    │   │   └── AdminAppointments.js
    │   ├── services/
    │   │   └── api.js          # Axios instance + all API calls
    │   ├── App.js
    │   ├── index.css
    │   └── index.js
    ├── .env.example
    ├── .gitignore
    └── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites
- Node.js v16+
- MongoDB (local installation or MongoDB Atlas cloud)
- npm

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/appointment-system.git
cd appointment-system
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file (copy from `.env.example`):

```bash
cp .env.example .env
```

Edit `.env` with your values:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/appointment_system
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
```

> **MongoDB Atlas:** Replace `MONGO_URI` with your Atlas connection string.

Start the backend server:

```bash
npm run dev
```

The backend will run at `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm start
```

The frontend will run at `http://localhost:3000`

---

## 🔐 Creating an Admin Account

After starting the backend, register a normal user, then manually update their role in MongoDB:

```javascript
// In MongoDB shell or MongoDB Compass
db.users.updateOne({ email: "admin@example.com" }, { $set: { role: "admin" } })
```

---

## 🌐 API Endpoints

### Auth (`/api/auth`)
| Method | Endpoint      | Access  | Description         |
|--------|---------------|---------|---------------------|
| POST   | /register     | Public  | Register new user   |
| POST   | /login        | Public  | Login user          |
| GET    | /profile      | Private | Get own profile     |
| PATCH  | /profile      | Private | Update own profile  |

### Doctors (`/api/doctors`)
| Method | Endpoint   | Access       | Description             |
|--------|------------|--------------|-------------------------|
| GET    | /          | Public       | Get all doctors (+ search) |
| GET    | /:id       | Public       | Get single doctor       |
| POST   | /          | Admin only   | Create doctor           |
| PUT    | /:id       | Admin only   | Full update doctor      |
| PATCH  | /:id       | Admin only   | Partial update doctor   |
| DELETE | /:id       | Admin only   | Delete doctor           |

### Appointments (`/api/appointments`)
| Method | Endpoint   | Access       | Description                  |
|--------|------------|--------------|------------------------------|
| GET    | /          | Private      | Get appointments (own/all)   |
| GET    | /:id       | Private      | Get single appointment       |
| POST   | /          | Private      | Book appointment             |
| PUT    | /:id       | Admin only   | Full update appointment      |
| PATCH  | /:id       | Private      | Update status                |
| DELETE | /:id       | Private      | Delete appointment           |

---

## 📌 Environment Variables

| Variable              | Description                          |
|-----------------------|--------------------------------------|
| `PORT`                | Backend server port (default: 5000)  |
| `MONGO_URI`           | MongoDB connection URI               |
| `JWT_SECRET`          | Secret key for JWT signing           |
| `REACT_APP_API_URL`   | Backend API base URL (frontend)      |

---

## 🚀 Running the Full Project

Open two terminals:

**Terminal 1 – Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 – Frontend:**
```bash
cd frontend
npm start
```

Then open `http://localhost:3000` in your browser.

---

## 👥 Author

Developed as a Semester Project for Full-Stack Web Application Development course.
