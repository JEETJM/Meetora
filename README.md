# Meetora — Real-Time Video Conferencing Platform

<p align="center">
  <img src="https://img.shields.io/badge/Meetora-Video%20Conferencing-635BDB?style=for-the-badge&logo=googlemeet&logoColor=white" alt="Meetora"/>
  <img src="https://img.shields.io/badge/MERN-Stack-3C873A?style=for-the-badge" alt="MERN Stack"/>
  <img src="https://img.shields.io/badge/LiveKit-SFU-00A884?style=for-the-badge" alt="LiveKit"/>
  <img src="https://img.shields.io/badge/Socket.IO-Real--Time-black?style=for-the-badge&logo=socketdotio" alt="Socket.IO"/>
</p>

<p align="center">
  <strong>Meet Smarter. Connect Better.</strong>
  <br/>
  A modern, real-time video conferencing platform designed to make online meetings simple, interactive, and accessible.
</p>

<p align="center">
  <a href="https://meetora-qeko.onrender.com/"><strong>Live Demo</strong></a> •
  <a href="https://github.com/JEETJM/Meetora"><strong>GitHub Repository</strong></a> •
  <a href="#features"><strong>Features</strong></a> •
  <a href="#installation-and-setup"><strong>Installation</strong></a>
</p>

---

## Overview

**Meetora** is a full-stack, real-time video conferencing application built using the MERN stack, LiveKit, and Socket.IO.

It provides an online meeting environment where users can create meetings, invite participants, communicate through audio and video, share their screens, and interact through real-time chat.

The application also includes meeting access management features such as a waiting room, participant approval, host controls, and meeting termination.

Meetora is designed with a modern interface, responsive layouts, and a scalable real-time communication architecture.

## Live Application

| Component | URL |
|---|---|
| Frontend | https://meetora-qeko.onrender.com |
| Backend API | https://meetora-backend-m8ed.onrender.com |
| GitHub Repository | https://github.com/JEETJM/Meetora |

> **Deployment note:** The application is deployed on Render. Production authentication and cross-origin API connectivity are being verified. Some free hosting instances may take time to wake up after inactivity.

---

## Features

### Authentication and User Management
- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Protected application routes.
- Authenticated meeting access.

### Meeting Management
- Create and manage meetings.
- Generate meeting codes.
- Join meetings using meeting codes.
- View meeting information and status.
- End meetings through host controls.

### Real-Time Video Conferencing
- Live audio communication.
- Live video communication.
- Camera and microphone controls.
- Screen sharing.
- Multi-participant meeting support.
- LiveKit-based media infrastructure.

### Waiting Room and Host Controls
- Participant join requests.
- Host approval and rejection.
- Participant management.
- Remove participants.
- Meeting termination by the host.

### Real-Time Communication
- In-meeting chat.
- Socket.IO-based real-time event communication.
- Participant connection and disconnection events.

### User Interface
- Modern and responsive interface.
- Dashboard and meeting management UI.
- Mobile-friendly layouts.
- Lucide React icons.
- Reusable React components.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Component-based user interface |
| Vite | Frontend development and build tooling |
| React Router DOM | Client-side routing |
| Axios | HTTP requests to backend APIs |
| Socket.IO Client | Real-time event communication |
| LiveKit Components | Video conferencing interface |
| LiveKit Client SDK | Real-time media interaction |
| Lucide React | Icons |
| CSS3 | Responsive styling |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | REST API and server framework |
| MongoDB | Database |
| Mongoose | Database object modeling |
| Socket.IO | Real-time communication |
| JSON Web Token | Authentication |
| bcryptjs | Password hashing |
| LiveKit Server SDK | Meeting token generation |
| CORS | Cross-origin resource sharing |
| dotenv | Environment configuration |

### Infrastructure and Deployment

| Service | Purpose |
|---|---|
| MongoDB Atlas | Cloud database |
| LiveKit Cloud | Real-time audio/video infrastructure |
| Render | Frontend and backend hosting |
| Git & GitHub | Version control and source code management |

---

## System Architecture

Meetora uses a client-server architecture with a separate real-time media infrastructure.

```mermaid
flowchart TD
    A[User / Browser] --> B[React Frontend]
    B --> C[Express Backend]
    C --> D[MongoDB Atlas]
    C --> E[JWT Authentication]
    C --> F[Socket.IO Server]
    C --> G[LiveKit Server SDK]
    G --> H[LiveKit Cloud SFU]
    B <--> H
    F <--> B
```

### Architecture Explanation

**1. Frontend Layer**

The React application provides the user interface for authentication, dashboard operations, meeting creation, and video conferencing.

**2. Backend Layer**

The Express server handles API requests, authentication, meeting management, participant access, and LiveKit token generation.

**3. Database Layer**

MongoDB Atlas stores application data such as user accounts, meetings, and meeting requests.

**4. Real-Time Event Layer**

Socket.IO handles real-time application events and connection notifications.

**5. Media Communication Layer**

LiveKit Cloud provides the SFU-based infrastructure for real-time audio, video, and screen-sharing communication.

---

## P2P vs SFU Architecture

Meetora's repository includes visual references for P2P and SFU architectures.

### Peer-to-Peer (P2P)

In a P2P architecture, participants establish direct connections with one another.

- Suitable for smaller communication scenarios.
- Each participant may need separate media connections.
- Network and bandwidth requirements can increase as participants grow.

### Selective Forwarding Unit (SFU)

Meetora uses LiveKit Cloud's SFU-based media infrastructure.

- Participants publish media streams to the SFU.
- The SFU forwards media streams to other participants.
- Reduces the need for every participant to establish a direct connection with every other participant.
- Provides a more scalable approach for multi-participant meetings.

---

## Application Workflow

```mermaid
flowchart TD
    A[Open Meetora] --> B{Authenticated?}
    B -->|No| C[Register / Login]
    B -->|Yes| D[Dashboard]
    C --> D
    D --> E[Create or Join Meeting]
    E --> F[Waiting Room]
    F --> G{Host Decision}
    G -->|Approved| H[Join Live Meeting]
    G -->|Rejected| I[Access Rejected]
    H --> J[Audio / Video / Screen Share / Chat]
    J --> K{Meeting Ended?}
    K -->|No| J
    K -->|Yes| L[Return to Dashboard]
```

---

## Project Structure

```text
Meetora/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .gitignore
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── P2P.jpeg
├── SFU.jpeg
└── README.md
```

---

## Installation and Setup

Follow these steps to run Meetora locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git
- MongoDB Atlas account or a MongoDB instance
- LiveKit Cloud account

### 1. Clone the Repository

```bash
git clone https://github.com/JEETJM/Meetora.git
```

Navigate into the project:

```bash
cd Meetora
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Configure the following variables:

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

JWT_SECRET=YOUR_STRONG_RANDOM_JWT_SECRET

CLIENT_URL=http://localhost:5173

LIVEKIT_URL=YOUR_LIVEKIT_SERVER_URL

LIVEKIT_API_KEY=YOUR_LIVEKIT_API_KEY

LIVEKIT_API_SECRET=YOUR_LIVEKIT_API_SECRET
```

Start the backend development server:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd Meetora/frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

---

## Environment Variables

### Backend Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Backend server port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used for JWT authentication |
| `CLIENT_URL` | Allowed frontend origin |
| `LIVEKIT_URL` | LiveKit server URL |
| `LIVEKIT_API_KEY` | LiveKit API key |
| `LIVEKIT_API_SECRET` | LiveKit API secret |

### Frontend Environment Variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

**Important Security Notes**

- Never commit `.env` files to GitHub.
- Never expose JWT secrets or LiveKit API secrets in frontend code.
- Use strong and unique secrets.
- Configure production environment variables through your hosting provider.
- Keep `.env` files in `.gitignore`.

---

## API Overview

The backend exposes REST API route groups.

| Route | Purpose |
|---|---|
| `/api/health` | Backend health check |
| `/api/auth` | Authentication operations |
| `/api/meetings` | Meeting management |
| `/api/livekit` | LiveKit meeting and participant operations |
| `/api/host` | Host-related operations |

The exact operations and request payloads are defined in the backend route and controller files.

### Health Check

```http
GET /api/health
```

Example successful response:

```json
{
  "success": true,
  "message": "Meetora backend is running!",
  "project": "Meetora"
}
```

---

## Authentication Flow

Meetora uses JWT-based authentication.

1. A user registers with account details.
2. The backend hashes the password using bcryptjs.
3. The user logs in with their credentials.
4. The backend verifies the credentials.
5. A JWT is generated after successful authentication.
6. Protected requests use the authentication token.

---

## Real-Time Meeting Flow

1. The host creates a meeting.
2. A participant receives or enters the meeting code.
3. The participant submits a join request.
4. The host reviews the pending request.
5. The host approves or rejects the request.
6. Approved participants can enter the meeting.
7. The backend generates the necessary LiveKit access token.
8. LiveKit Cloud handles real-time media communication.
9. Participants can communicate using audio, video, screen sharing, and chat.
10. The host can remove participants or end the meeting.

---

## Deployment

Meetora is deployed using Render.

### Backend Deployment

1. Push the backend source code to GitHub.
2. Create a new Render Web Service.
3. Connect the Meetora repository.
4. Configure the root directory:

```text
backend
```

5. Set the build command:

```bash
npm install
```

6. Set the start command:

```bash
npm start
```

7. Configure the backend environment variables.
8. Deploy the service.

### Frontend Deployment

1. Create a Render Static Site.
2. Connect the Meetora GitHub repository.
3. Configure the root directory:

```text
frontend
```

4. Set the build command:

```bash
npm install && npm run build
```

5. Set the publish directory:

```text
dist
```

6. Configure the frontend environment variable:

```env
VITE_API_URL=https://YOUR_BACKEND_URL/api
```

7. Deploy the static site.

### Production CORS Configuration

Set the backend `CLIENT_URL` to the exact deployed frontend origin.

Example:

```env
CLIENT_URL=https://YOUR_FRONTEND_URL
```

Do not include a route such as `/login` in the origin.

---

## Testing Checklist

| Feature | Test |
|---|---|
| Registration | Create a new account |
| Login | Authenticate with valid credentials |
| Dashboard | Access authenticated dashboard |
| Meeting Creation | Create a new meeting |
| Meeting Join | Join using meeting code |
| Waiting Room | Submit a participant request |
| Host Approval | Approve a participant |
| Host Rejection | Reject a participant |
| Audio | Test microphone |
| Video | Test camera |
| Screen Sharing | Share and stop sharing |
| Chat | Exchange meeting messages |
| Participant Removal | Remove a participant |
| End Meeting | Terminate a meeting |
| Responsive UI | Test mobile and desktop layouts |

---

## Future Improvements

The following features are potential future enhancements:

- Meeting recording.
- Virtual backgrounds.
- Meeting scheduling and calendar integration.
- Screen annotation.
- Noise cancellation.
- Advanced participant permissions.
- Waiting room notifications.
- Meeting analytics.
- Enhanced security and rate limiting.
- Improved accessibility.
- Performance optimization and frontend code splitting.

---

## Challenges and Learning Outcomes

Developing Meetora involved working with multiple technologies and integrating several independent systems.

Key learning areas include:

- Building a full-stack MERN application.
- Implementing JWT authentication.
- Designing RESTful API routes.
- Integrating MongoDB Atlas.
- Implementing real-time communication with Socket.IO.
- Understanding WebRTC-based media communication.
- Integrating LiveKit Cloud and SFU architecture.
- Managing participant permissions and waiting rooms.
- Configuring CORS across separate production services.
- Deploying full-stack applications on Render.
- Managing environment variables and production configuration.

---

## Contributing

Contributions, suggestions, and feedback are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Commit your changes.
5. Push your branch.
6. Open a Pull Request.

---

## Author

**Jeet Mondal**

Full Stack Developer | AI Enthusiast | Open Source Learner

- GitHub: [@JEETJM](https://github.com/JEETJM)
- Project Repository: [Meetora](https://github.com/JEETJM/Meetora)
- Live Application: [Meetora](https://meetora-qeko.onrender.com)

---

## License

No license has currently been specified for this repository.

If you intend to permit public reuse, modification, or distribution, consider adding an appropriate open-source license.

---

<p align="center">
  <strong>Meetora — Meet Smarter. Connect Better.</strong>
  <br/>
  Built with passion, code, and continuous learning.
</p>

<p align="center">
  If you find this project interesting, consider giving the repository a star!
</p>
