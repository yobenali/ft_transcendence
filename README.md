<div align="center">

# 🏓 ft_transcendence

### Real-Time Multiplayer Pong & Chat SPA
**The Final Common Core Project at 1337 / 42 Network**

![Status](https://img.shields.io/badge/Status-Completed-brightgreen?style=for-the-badge)
![Language](https://img.shields.io/badge/TypeScript-100%25-brightgreen?style=for-the-badge)
![Docker](https://img.shields.io/badge/Docker-Containerized-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)
[![React](https://img.shields.io/badge/React-18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)](https://nestjs.com/)

</div>

<br>

## 🟢 Overview
**ft_transcendence** is a comprehensive, real-time Single Page Application (SPA) developed as the capstone project for the 42/1337 Common Core. It features a fully functional multiplayer Ping-Pong game, an integrated live chat system, and robust user management. 

Built with a strong emphasis on **structured data handling**, **dynamic UI updates**, and **secure API integrations**, this project bridges the gap between an interactive frontend and a scalable, containerized backend.

## 🟩 Key Features

### 🎮 Real-Time Multiplayer Gameplay
*   **WebSocket Integration:** Powered by `Socket.io` for ultra-low latency, real-time game state synchronization.
*   **Matchmaking System:** Automated queue system to pair players for instant 1v1 matches.
*   **Game Physics & State:** Custom vector-based physics engine handling collision detection and paddle mechanics.

### 💬 Live Chat & Social Features
*   **Real-time Messaging:** Instant direct messages and global chat rooms.
*   **User Presence:** Live status indicators (online, offline, in-game) using WebSockets.
*   **Friend System:** Add, block, and challenge friends directly from the chat interface.

### 🔐 Security & Authentication
*   **42 OAuth 2.0:** Seamless integration with the 42 intra network for authentication.
*   **Two-Factor Authentication (2FA):** TOTP-based 2FA using QR codes (`otplib`, `qrcode`) for enhanced account security.
*   **JWT & Session Management:** Secure, HTTP-only cookie-based JWT handling to prevent XSS and CSRF attacks.

### 📊 User Profiles & Statistics
*   **Dynamic Data Visualization:** Interactive match history and win/loss ratios rendered with `Chart.js`.
*   **Achievement System:** Track milestones and player progression.
*   **Responsive UI:** Smooth, accessible dropdowns and scrollable components built with `Radix UI` and `FontAwesome`.

---

## 🛠️ Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React 18, TypeScript, React Router v6, Radix UI, Chart.js, Axios, Socket.io-client |
| **Backend** | NestJS, TypeScript, Prisma ORM, Passport.js (42 OAuth, JWT), Socket.io |
| **Database** | PostgreSQL 13 |
| **DevOps** | Docker, Docker Compose, Multi-stage builds |

---

## 🏗️ Architecture & System Design

The project follows a clean separation of concerns, utilizing a bridge network (`spaceNetwork`) to allow seamless communication between microservices.

```text
ft_transcendence/
├── back/                 # NestJS Backend
│   ├── src/
│   │   ├── auth/         # 42 OAuth, JWT, 2FA logic
│   │   ├── game/         # WebSocket game gateway & physics
│   │   ├── chat/         # Real-time messaging gateway
│   │   ├── users/        # Profile & stats management
│   │   └── prisma/       # Database schema & migrations
├── front/                # React Frontend
│   ├── src/
│   │   ├── components/   # Reusable UI (Radix, Chat, Forms)
│   │   ├── pages/        # SPA Routes (React Router)
│   │   ├── hooks/        # Custom hooks for WebSockets & API
│   │   └── services/     # Axios API clients & state logic
├── docker-compose.yml    # Orchestration for DB, Back, Front
