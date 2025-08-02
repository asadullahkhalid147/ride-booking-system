# 🚖 Ride Booking System

A fully functional ride-booking backend service built with **Node.js**, **Express**, and **TypeScript**. This system enables riders to request rides, drivers to accept them, and admins to monitor and manage the ecosystem securely.

---

## 🌟 Project Overview

This project simulates a real-life ride-sharing platform where:

- Users (Riders) can request rides.
- Drivers can accept or reject rides and update ride status.
- Admins can manage users and drivers.
- Secure authentication is implemented for both roles.

---

## ✨ Features

- 🔐 **Role-Based Authentication (Rider / Driver / Admin)**
- 🚗 **Ride Request, Cancel, Status Update**
- 📊 **Ride History and Earning Tracking**
- 🧰 **Driver Availability Management**
- ❌ **User & Driver Blocking Mechanism**
- 🧾 **Status History Tracking**
- ✅ **Zod-based Request Validation**
- 💾 **MongoDB Storage with Mongoose**

---

## 🛠️ Tech Stack

| Category     | Tools                      |
|--------------|----------------------------|
| ⚙️ Runtime    | Node.js                    |
| 🔧 Framework | Express.js                 |
| 🧠 Language   | TypeScript                 |
| 🛢️ Database  | MongoDB + Mongoose         |
| 🛡️ Security  | JWT, bcrypt                |
| 📦 Others    | cors, cookie-parser, dotenv, zod |

---

## 📚 API Endpoints

### 👤 User API

| Method | Endpoint                                               | Description                      |
|--------|--------------------------------------------------------|----------------------------------|
| POST   | `/api/v1/user/register`                                | Register a new user              |
| GET    | `/api/v1/user/all-users`                               | Get all users                    |
| PATCH  | `/api/v1/user/:id`                                     | Update user information          |
| PATCH  | `/api/v1/user/active-blocked/:id`                      | Block or unblock a user          |

---

### 🔐 Auth API

| Method | Endpoint                                               | Description                      |
|--------|--------------------------------------------------------|----------------------------------|
| POST   | `/api/v1/auth/loginRider`                              | Rider login                      |
| POST   | `/api/v1/auth/loginDriver`                             | Driver login                     |

---

### 🚘 Ride API

| Method | Endpoint                                               | Description                            |
|--------|--------------------------------------------------------|----------------------------------------|
| POST   | `/api/v1/ride/createRide`                              | Rider requests a ride                  |
| PATCH  | `/api/v1/ride/cancel/:id`                              | Rider cancels a ride                   |
| GET    | `/api/v1/ride/history/:id`                             | Get ride history for a rider           |
| PATCH  | `/api/v1/ride/status/:id`                              | Driver accepts/rejects a ride request  |
| PATCH  | `/api/v1/ride/updated-status/:id`                      | Driver updates ride status             |

---

### 🧍 Driver API

| Method | Endpoint                                               | Description                                |
|--------|--------------------------------------------------------|--------------------------------------------|
| POST   | `/api/v1/driver/register`                              | Register a new driver                      |
| GET    | `/api/v1/driver/all-drivers`                           | Admin gets all driver data                 |
| PATCH  | `/api/v1/driver/available/:id`                         | Set driver availability (Online/Offline)   |
| PATCH  | `/api/v1/driver/:id`                                   | Driver updates own profile                 |
| PATCH  | `/api/v1/driver/active-blocked/:id`                    | Admin blocks/unblocks a driver             |
| GET    | `/api/v1/driver/earning-history/:id`                   | Driver views earning history               |

---

## 🔐 Security & Validation

- JWT-based authentication for secure API access
- Role-based access control for protected routes
- Zod used for powerful schema validation
- Passwords are hashed using `bcrypt`

---

## 🧪 How to Run (Development)

```bash
# Clone the repo
git clone https://github.com/your-username/ride-booking-system.git
cd ride-booking-system

# Install dependencies
npm install

# Create a .env file and add environment variables
cp .env.example .env

# Run development server
npm run dev
```

📄 License
This project is open-source and available under the MIT License.

🙌 Author
Made with ❤️ Asadullah Khalid
