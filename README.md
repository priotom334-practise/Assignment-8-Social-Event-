<div align="center">

# 🌍 ComunityCare

### *Small actions. Big community impact.*

A full-stack platform that brings people together to organize and join social-good events — from **tree plantation** and **winter cloth distribution** to **food drives** and **community clean-ups**.

<br/>

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

[Live Demo](#) · [Report a Bug](../../issues) · [Request a Feature](../../issues)

</div>

---

## 📖 About the Project

**ComunityCare** is a community-driven event management platform built to make social-good activities easier to organize and easier to join. Anyone can create an event for a cause they care about, and anyone else can discover it and take part — turning good intentions into real, organized action.

Instead of scattered social media posts and word-of-mouth, EventHub gives organizers and volunteers one dedicated place to **plan, discover, and participate**.

---

## ✨ Key Features

| | Feature | Description |
|---|---|---|
| 🗓️ | **Create Events** | Organize your own event with title, description, date, location, and category. |
| 🤝 | **Join Events** | Browse events created by other users and join the ones you care about. |
| 🌱 | **Cause-Based Categories** | Tree plantation, winter cloth distribution, food distribution, and clean-up drives. |
| 👥 | **Community Participation** | Connect organizers and volunteers in one shared space. |
| 🔐 | **User Accounts** | Secure authentication so every user can manage their own events and participation. |
| 📱 | **Responsive Design** | A smooth experience across desktop, tablet, and mobile. |

---

## 🎯 Supported Event Types

<div align="center">

| 🌳 Plantation | 🧥 Winter Cloth Distribution | 🍲 Food Distribution | 🧹 Clean-Up Drives |
|:---:|:---:|:---:|:---:|
| Grow a greener future | Keep people warm in winter | Fight hunger together | Keep our surroundings clean |

</div>

---

## 🛠️ Tech Stack

**Frontend**
- [Next.js](https://nextjs.org/) — React framework for fast, SEO-friendly pages
- [TypeScript](https://www.typescriptlang.org/) — type-safe, maintainable code
- JavaScript, HTML5, CSS3

**Backend**
- [Node.js](https://nodejs.org/) — JavaScript runtime
- [Express.js](https://expressjs.com/) — REST API and server logic


## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm or yarn
- A configured database (see `.env` below)

## Authentication

Authentication uses Better Auth with MongoDB for email/password accounts and Google sign-in. Configure these values in `.env`:

- `BETTER_AUTH_URL` — the app's public base URL (for local development, `http://localhost:3000`)
- `SERVER_URL` — the separate event API server base URL (for local development, `http://localhost:5000`)
- `BETTER_AUTH_SECRET` — a private, randomly generated secret of at least 32 characters
- `MONGODB_URI` — the MongoDB connection string
- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` — Google OAuth credentials


## 📂 Project Structure

```
├── client/          # Next.js + TypeScript frontend
│   ├── app/         # Pages and routes
│   ├── components/  # Reusable UI components
│   └── ...
├── server/          # Express + Node.js backend
│   ├── routes/      # API routes
│   ├── controllers/ # Request handlers
│   ├── models/      # Data models
│   └── ...
└── README.md
```

---

## 🗺️ Roadmap

- [x] Create and join events
- [x] Cause-based event categories
- [ ] Event search and filters
- [ ] Notifications and reminders
- [ ] Volunteer profiles and impact history
- [ ] Event photo gallery

---


<div align="center">

### 💚 Built with purpose

*If you like this project, please consider giving it a ⭐ — it helps a lot!*

</div>
