<!-- ============================================================ -->
<!--                          HERO                                 -->
<!-- ============================================================ -->

<div align="center">

<!-- ASSET: logo — replace once docs/assets/branding/e3rafni-logo.png is added -->
<img src="docs/assets/branding/e3rafni-logo.png" alt="E3rafni logo" width="140" />

# E3rafni &nbsp;·&nbsp; اعرفني

### A real-time, Arabic-first social guessing game: discover your secret word before your opponent discovers theirs.

<p>
  <a href="https://nextjs.org"><img alt="Next.js" src="https://img.shields.io/badge/Next.js-16.3-000000?style=for-the-badge&logo=nextdotjs&logoColor=white"></a>
  <a href="https://react.dev"><img alt="React" src="https://img.shields.io/badge/React-19.2-149ECA?style=for-the-badge&logo=react&logoColor=white"></a>
  <a href="https://www.typescriptlang.org"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white"></a>
  <a href="https://socket.io"><img alt="Socket.IO" src="https://img.shields.io/badge/Socket.IO-4.8-010101?style=for-the-badge&logo=socketdotio&logoColor=white"></a>
</p>
<p>
  <a href="https://www.prisma.io"><img alt="Prisma" src="https://img.shields.io/badge/Prisma-7.9-2D3748?style=for-the-badge&logo=prisma&logoColor=white"></a>
  <a href="https://www.mysql.com"><img alt="MySQL" src="https://img.shields.io/badge/MySQL-8.4-4479A1?style=for-the-badge&logo=mysql&logoColor=white"></a>
  <a href="https://redis.io"><img alt="Redis" src="https://img.shields.io/badge/Redis-7-DC382D?style=for-the-badge&logo=redis&logoColor=white"></a>
  <a href="https://ant.design"><img alt="Ant Design" src="https://img.shields.io/badge/Ant_Design-6-0170FE?style=for-the-badge&logo=antdesign&logoColor=white"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-7C3AED?style=for-the-badge"></a>
</p>

<p>
  <a href="#about-e3rafni">About</a> ·
  <a href="#game-mechanics">How to Play</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#api-reference">API</a> ·
  <a href="#socketio-events">Socket.IO Events</a> ·
  <a href="#troubleshooting">Troubleshooting</a>
</p>

</div>

<br />

<!-- ASSET: hero screenshot — replace once docs/assets/screenshots/round-player-view.png is added -->
<p align="center">
  <img src="docs/assets/screenshots/round-player-view.png" alt="E3rafni: a live round seen by a player" width="900" />
</p>

---

## Table of Contents

- [About E3rafni](#about-e3rafni)
- [Screenshots and Demo](#screenshots-and-demo)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Game Mechanics](#game-mechanics)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Step 1: Clone the Repository](#step-1-clone-the-repository)
  - [Step 2: Install Dependencies](#step-2-install-dependencies)
  - [Step 3: Start MySQL and Redis](#step-3-start-mysql-and-redis)
  - [Step 4: Configure Environment Variables](#step-4-configure-environment-variables)
  - [Step 5: Set Up the Database with Prisma](#step-5-set-up-the-database-with-prisma)
  - [Step 6: Run E3rafni](#step-6-run-e3rafni)
  - [Step 7: Verify Everything Works](#step-7-verify-everything-works)
- [Available Scripts](#available-scripts)
- [API Reference](#api-reference)
- [Socket.IO Events](#socketio-events)
- [Database Overview](#database-overview)
- [Security](#security)
- [Troubleshooting](#troubleshooting)
- [License](#license)
- [Author](#author)

---

## About E3rafni

**E3rafni** (Arabic: **اعرفني**, *"Know me"*) is a competitive social party game for groups of friends, built as a full-stack, real-time web application with a fully **Arabic, right-to-left interface**.

Friends gather in a **room**. In every **round**, a **ruler** secretly assigns a word to each of two **players**. Each player can see their opponent's word but **never their own**. Players take turns asking yes/no questions to work out their own hidden word, while the ruler and the **viewers** watch with full knowledge of both words. The first player to discover their word wins.

Behind the game is a production-style architecture:

- A **Next.js 16 App Router** application that serves both the UI and a REST API.
- A dedicated **Socket.IO server** that synchronizes every participant in real time.
- **MySQL** (through **Prisma 7**) for durable data such as users, rooms, rounds, words, cards and results, protected by database-level triggers.
- **Redis** for short-lived security data: one-time passwords, password-reset tokens and rate limiting.
- Email one-time-password verification, **Google Sign-In**, and JWT sessions in **httpOnly cookies**.

---

## Screenshots and Demo

> No live deployment is available at the moment. You can run E3rafni locally by following [Getting Started](#getting-started).

<!-- ASSET: gameplay demo — replace once docs/assets/demo/gameplay-demo.gif is added -->
<p align="center">
  <img src="docs/assets/demo/gameplay-demo.gif" alt="E3rafni gameplay demo: a round played across several browser windows" width="900" />
</p>

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/assets/screenshots/login.png" alt="Login page" /><br />
      <sub><b>Login</b>: email and password, or Google Sign-In</sub>
    </td>
    <td align="center" width="50%">
      <img src="docs/assets/screenshots/signup-otp.png" alt="Sign-up email verification" /><br />
      <sub><b>Sign-up</b>: 6-digit email verification code</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/assets/screenshots/rooms-dashboard.png" alt="Rooms dashboard" /><br />
      <sub><b>Rooms dashboard</b>: public rooms, your rooms, join by code</sub>
    </td>
    <td align="center">
      <img src="docs/assets/screenshots/create-room.png" alt="Create room with custom cards" /><br />
      <sub><b>Create room</b>: capacity, privacy and custom cards</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/assets/screenshots/room-lobby.png" alt="Room lobby" /><br />
      <sub><b>Room lobby</b>: members, join code / QR, ruler selection</sub>
    </td>
    <td align="center">
      <img src="docs/assets/screenshots/round-settings.png" alt="Round settings" /><br />
      <sub><b>Round settings</b>: players, viewers, words and timing</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/assets/screenshots/round-ruler-view.png" alt="Round as seen by the ruler" /><br />
      <sub><b>Ruler view</b>: both secret words visible</sub>
    </td>
    <td align="center">
      <img src="docs/assets/screenshots/end-round-dialog.png" alt="End round dialog" /><br />
      <sub><b>End of round</b>: the ruler records the results</sub>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="docs/assets/screenshots/match-history.png" alt="Match history" /><br />
      <sub><b>Match history</b>: wins, losses and draws</sub>
    </td>
    <td align="center">
      <img src="docs/assets/screenshots/profile-edit.png" alt="Edit profile" /><br />
      <sub><b>Profile</b>: name and profile picture</sub>
    </td>
  </tr>
</table>

---

## Features

### Gameplay

| Feature | Description |
|---|---|
| **Rooms** | Create public or private rooms with a custom name and member capacity. Each room gets a unique 8-character join code made of easy-to-read characters (no `0/O` or `1/I` confusion). |
| **Easy joining** | Share the room by copying its code or showing its **QR code**, which opens the room's link. Public rooms are listed on the dashboard. |
| **Role-based rounds** | Each round has a **ruler**, exactly **two players**, and any number of **viewers**. Every role sees a different view of the round. |
| **Secret words** | The ruler assigns a secret word (up to 100 characters) to each player. A player only ever sees the opponent's word during the round. |
| **Turn-based timing** | Configurable round and turn durations (seconds, minutes or hours). Turns alternate automatically, and every client computes the current turn the same way. |
| **Custom cards** | Room owners design cards (title, description, colour, per-player limit) that players can play during a round. |
| **Live word changes** | The ruler can change a player's secret word mid-round, for example when a card asks for it, and everyone's screen updates instantly. |
| **Results and standings** | The ruler or room owner records **win / loss / draw** for each player. Wins accumulate per room. |
| **Match history** | Every player has a personal history of the rounds they played and their results. |

### Accounts and Security

| Feature | Description |
|---|---|
| **Email sign-up with OTP** | A 3-step sign-up flow (details → 6-digit email code → profile photo). The account is only created after the email is verified. |
| **Google Sign-In** | One-click sign-in with Google Identity Services. The ID token is verified on the server. |
| **Password reset** | Reset by email OTP, followed by a single-use, short-lived reset token. |
| **JWT sessions** | Signed JWTs in `httpOnly`, `SameSite=Strict` cookies. The same cookie also authenticates the Socket.IO connection. |
| **Rate limiting** | Redis-backed limits per IP **and** per email for login, OTP sending and verification, password reset, and room joining. |
| **Strong passwords** | At least 8 characters, with upper case, lower case, a digit and a special character. Stored as bcrypt hashes. |
| **Profile pictures** | Upload JPEG, PNG or WebP images up to 5 MB, or use your Google profile picture. |

### Real-Time Experience

- Room members see joins, departures, ruler changes, round starts and round endings **instantly**.
- During a round, word edits and card usage are broadcast to every participant.
- When the owner ends the room, everyone in it is notified.

---

## Technology Stack

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=nextjs,react,ts,nodejs,prisma,mysql,redis,docker&theme=light" alt="Technology icons" />
  </a>
</p>

| Layer | Technology | Role in E3rafni |
|---|---|---|
| **Framework** | [Next.js 16.3](https://nextjs.org) (App Router) | Pages, server rendering, REST API route handlers, route-protection middleware |
| **UI** | [React 19.2](https://react.dev), [Ant Design 6](https://ant.design), CSS Modules | Components and styling, Arabic RTL layout with the Cairo font |
| **Language** | [TypeScript 5](https://www.typescriptlang.org) | Type safety across the client, the server and the Socket.IO server |
| **Real-time** | [Socket.IO 4.8](https://socket.io) (server and client) | Live room and round updates |
| **ORM** | [Prisma 7.9](https://www.prisma.io) + `@prisma/adapter-mariadb` | Type-safe database access, migrations, generated client |
| **Database** | [MySQL 8.4](https://www.mysql.com) | Persistent data and capacity-enforcing triggers |
| **Cache / ephemeral store** | [Redis 7](https://redis.io) via [`ioredis`](https://github.com/redis/ioredis) | OTPs, password-reset tokens, rate-limit counters |
| **Authentication** | [`jose`](https://github.com/panva/jose) (JWT), [`bcryptjs`](https://github.com/dcodeIO/bcrypt.js), [`google-auth-library`](https://github.com/googleapis/google-auth-library-nodejs) | Sessions, password hashing, Google ID-token verification |
| **Email** | [Nodemailer](https://nodemailer.com) (Gmail) | OTP emails with an Arabic HTML template |
| **Utilities** | `nanoid`, `qrcode.react`, `react-toastify`, `@svgr/webpack` | Room codes, QR codes, notifications, SVG-as-component imports |
| **Tooling** | ESLint 9, `tsx`, Docker Compose | Linting, running the TypeScript Socket.IO server, local MySQL and Redis |

---

## System Architecture

E3rafni runs as **two Node.js processes** backed by **two data stores**:

1. **The Next.js app** (`npm run dev`, port `3000`) serves every page and every REST endpoint under `/api`. **All game state changes go through this API.**
2. **The Socket.IO server** (`npm run socket`, port `SOCKET_PORT`) is a lightweight real-time notification hub. When a client changes something through the API, it emits an event. The socket server relays it to everyone in the room, and their clients re-fetch fresh data from the API.

```mermaid
flowchart LR
    subgraph Client["Browser (React, Arabic RTL)"]
        UI["Pages and components"]
        SIO_C["socket.io-client"]
        GIS["Google Identity Services button"]
    end

    subgraph Next["Next.js app (port 3000)"]
        MW["middleware.ts: JWT route protection"]
        API["/api route handlers"]
        SVC["services/*: business logic"]
    end

    subgraph RT["Socket.IO server (SOCKET_PORT)"]
        SIO_S["socket-server.ts: cookie JWT auth and room broadcasts"]
    end

    subgraph Data["Data stores (Docker Compose)"]
        DB[("MySQL 8.4")]
        RD[("Redis 7")]
    end

    GMAIL["Gmail SMTP"]
    GOOGLE["Google OAuth (token verification)"]

    UI -- "HTTP + token cookie" --> MW --> API --> SVC
    SVC -- "Prisma Client (MariaDB adapter)" --> DB
    SVC -- "ioredis: OTPs, reset tokens, rate limits" --> RD
    SVC -- "Nodemailer" --> GMAIL
    API -- "verify ID token" --> GOOGLE
    GIS -- "credential (ID token)" --> UI
    SIO_C <-- "WebSocket + token cookie" --> SIO_S
    SIO_S -- "owner / ruler checks via Prisma" --> DB
```

### Authentication Flow (Email Sign-up)

```mermaid
sequenceDiagram
    autonumber
    actor U as User
    participant B as Browser
    participant A as Next.js API
    participant R as Redis
    participant M as Gmail SMTP
    participant D as MySQL

    U->>B: Enter name, email, password
    B->>A: POST /api/auth/signup
    A->>R: Check IP rate limit and resend cooldown
    A->>R: Store hashed password + hashed OTP (TTL 5 min)
    A->>M: Send 6-digit OTP email
    A-->>B: 200 "OTP sent"
    U->>B: Enter the OTP
    B->>A: POST /api/auth/verify-email
    A->>R: Check rate limits, read and compare OTP hash
    A->>D: Create user
    A->>R: Delete pending sign-up
    A-->>B: Set-Cookie token (JWT, httpOnly, 30 days)
    B->>B: Continue to the profile-photo step
```

Google Sign-In follows a shorter path. The browser receives a Google ID token from Google Identity Services and sends it to `POST /api/auth/google`. The server verifies it against `AUTH_GOOGLE_ID`, signs in an existing Google account or creates a new one, and sets the same `token` cookie.

### Real-Time Round Flow

```mermaid
sequenceDiagram
    autonumber
    participant O as Room owner
    participant RU as Ruler
    participant P as Players and viewers
    participant A as Next.js API
    participant S as Socket.IO server

    O->>A: POST /api/rooms/{code}/rounds { rulerId }
    O->>S: emit server:round-ruler-updated
    S-->>P: round:ruler-updated
    RU->>A: POST /api/rooms/{code}/rounds/start (players, viewers, words, timing)
    RU->>S: emit server:round-started
    S-->>P: round:started
    P->>A: GET round, words and members (each sees only what their role allows)
    Note over P: Players alternate turns asking yes/no questions
    P->>A: POST /api/rooms/{code}/rounds/players/cards/{cardId}/use
    P->>S: emit round:card-used
    S-->>RU: card:used
    RU->>A: PATCH /api/rooms/{code}/rounds/players/{playerId}/word
    RU->>S: emit round:player-word-updated
    S-->>P: player:word-updated
    RU->>A: POST /api/rooms/{code}/rounds/end [results]
    RU->>S: emit server:round-ended
    S-->>P: round:ended
```

---

## Game Mechanics

### Roles

| Role | Who | What they can do |
|---|---|---|
| **Room owner** | The user who created the room | Chooses (and can change) the ruler before a round starts, can end a round and record results, and can end the whole room. |
| **Ruler** | Selected by the owner for each round | Picks the two players and the viewers, assigns the secret words, sets the timing, starts the round, changes words mid-round, and records the results. |
| **Player** | Exactly two per round, chosen by the ruler | Takes turns asking yes/no questions to discover their own word, and can play the room's cards. |
| **Viewer** | Chosen by the ruler | Watches the round with full knowledge of both words. |
| **Unassigned member** | Any room member without a role this round | Is in the room but cannot see any secret word. |

### Who Sees Which Word

This is enforced **on the server** by `GET /api/rooms/{roomCode}/rounds/words`, so a client can never receive a word its role is not allowed to see.

| Role | Player A's word | Player B's word |
|:---|:---:|:---:|
| Player A | Hidden until the round ends | Visible |
| Player B | Visible | Hidden until the round ends |
| Ruler | Visible | Visible |
| Viewer | Visible | Visible |
| Unassigned member | Hidden | Hidden |

### How a Round Is Played

1. **The room owner selects the ruler.** This creates the round in the `WAITING` state. The owner can change the ruler while the round is still waiting.
2. **The ruler selects two players and assigns viewers.** The ruler cannot be a player or a viewer, and the two players cannot be viewers.
3. **The ruler assigns a secret word to each player** and sets the **round duration** and an optional **turn duration** (in seconds, minutes or hours; the turn duration defaults to 20 seconds). The round must be long enough for at least two turns.
4. **The round starts** (`PLAYING`). Each player sees the opponent's word but not their own. The ruler and viewers see both words, and unassigned members see none.
5. **Players take turns asking their opponent yes/no questions** to discover their own hidden word. The current turn switches automatically every turn duration. The starting player is chosen deterministically from the round, so every screen agrees on whose turn it is.
6. **The winner is the player who correctly discovers their hidden word first.**
7. **The ruler or room owner ends the round** and records each player's result: **win, loss or draw**. The round becomes `FINISHED`, each winner's room win count goes up by one, and players can now see their own words.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> WAITING: Owner selects the ruler
    WAITING --> WAITING: Owner changes the ruler
    WAITING --> PLAYING: Ruler sets players, viewers, words and timing, then starts
    PLAYING --> PLAYING: Turns alternate, cards are played, ruler edits words
    PLAYING --> FINISHED: Ruler or owner records win / loss / draw
    FINISHED --> [*]
```

### Custom Cards

When creating a room, the owner can design any number of **cards**. Each card has:

| Field | Rule |
|---|---|
| **Title** | Up to 50 characters |
| **Description** | Up to 300 characters |
| **Colour** | A hex colour, for example `#7C3AED` |
| **Maximum uses per player** | At least 1 |

**Usage rules**

- Only the **two players** of the current round can play cards.
- The limit is **per player, across the whole room**. If a card's limit is 5, each player may use it up to 5 times over all rounds in that room, independently of other players.
- A player can use the **same card only once per round**.
- When a card is played, every participant is notified in real time, and the **ruler carries out the request**.

**Example cards**

| Card | Effect |
|---|---|
| **Change My Word** | The player asks the ruler to replace their own secret word when it is too difficult to guess. |
| **Change Opponent's Word** | The player asks the ruler to replace the opponent's secret word, especially when the opponent is close to guessing it. |

### Rooms and Membership

- A room has a **capacity** (default 10). It is enforced by MySQL triggers, so a room can never exceed its capacity, even under simultaneous joins.
- **Private** rooms do not appear in the public list and can only be joined with the room code.
- A member can **leave** a room at any time. When the **owner** leaves, the room is **finished** for everyone.

---

## Project Structure

```text
e3rafni/
├── app/                              # Next.js App Router
│   ├── (auth)/                       # Public authentication pages
│   │   ├── login/                    #   /login
│   │   ├── signup/                   #   /signup (3-step sign-up)
│   │   └── forgot-password/          #   /forgot-password
│   ├── (main)/                       # Authenticated pages (protected by middleware)
│   │   ├── page.tsx                  #   /  -> redirects to /rooms
│   │   ├── rooms/                    #   /rooms (dashboard)
│   │   │   ├── create/               #   /rooms/create
│   │   │   └── [roomCode]/           #   /rooms/:roomCode (lobby)
│   │   │       └── round/            #   /rooms/:roomCode/round (live round)
│   │   ├── matches/history/          #   /matches/history
│   │   └── profile/edit/             #   /profile/edit
│   ├── api/                          # REST API route handlers (see API Reference)
│   │   ├── auth/                     #   sign-up, login, Google, OTP, password reset
│   │   ├── rooms/                    #   rooms, members, rounds, words, cards
│   │   └── user/                     #   profile, profile image, match history
│   ├── generated/prisma/             # Generated Prisma Client (created by `prisma generate`, git-ignored)
│   ├── layout.tsx                    # Root layout (lang="ar", dir="rtl", fonts, Google script)
│   └── globals.css                   # Global styles and theme variables
├── components/                       # React UI components (one folder per component + CSS Module)
├── services/                         # Server-side business logic (rooms, rounds, auth, Redis, email…)
├── lib/
│   ├── prisma.ts                     # Prisma Client singleton (MariaDB driver adapter)
│   └── redis.ts                      # ioredis client
├── utils/                            # JWT helpers, rate limiting, Redis keys, turn calculation…
├── middleware/auth.middleware.ts     # JWT + role check used by middleware.ts
├── middleware.ts                     # Protects the routes listed in constant/routes.constants.ts
├── constant/                         # Routes, Redis TTLs, pagination and API constants
├── templates/otp-email-ar.ts         # Arabic HTML email template for OTP codes
├── types/                            # Shared TypeScript types
├── styles/                           # Shared CSS Modules
├── prisma/
│   ├── schema.prisma                 # Data model (MySQL)
│   └── migrations/                   # SQL migrations, including capacity triggers
├── prisma.config.ts                  # Prisma 7 configuration (reads MySQL_URL from .env)
├── mysql/init.sql                    # Grants privileges to the Docker MySQL user on first start
├── public/                           # Static assets (icons, images, uploaded profile pictures)
├── socket-server.ts                  # Standalone Socket.IO server
├── docker-compose.yml                # MySQL 8.4 + Redis 7 for local development
├── next.config.ts                    # SVGR loader, allowed remote images (Google avatars)
├── package.json
└── LICENSE
```

---

## Getting Started

This guide assumes **no previous development experience**. Follow the steps in order. Every command is meant to be typed into a **terminal**:

- **Windows:** open **PowerShell** (press <kbd>Win</kbd>, type *PowerShell*, press <kbd>Enter</kbd>).
- **macOS:** open **Terminal** (press <kbd>Cmd</kbd> + <kbd>Space</kbd>, type *Terminal*).
- **Linux:** open your distribution's terminal (often <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>T</kbd>).

> [!NOTE]
> Lines starting with `#` inside code blocks are comments that explain the command. You do not need to type them.

### Prerequisites

You need **four** tools. Docker is the easiest way to get MySQL and Redis, because the repository already includes a `docker-compose.yml` for them.

| Tool | What it is | Why E3rafni needs it | Download |
|---|---|---|---|
| **Node.js** (`^20.19`, `^22.12` or `>=24`) | Runs JavaScript outside the browser. Includes **npm**, the package manager. | Runs Next.js, the Socket.IO server and the Prisma CLI. | [nodejs.org](https://nodejs.org/en/download) (choose the **LTS** version) |
| **Git** | Version-control tool. | Downloads (clones) the project. | [git-scm.com](https://git-scm.com/downloads) |
| **Docker Desktop** (includes Docker Compose) | Runs software in isolated containers. | Starts MySQL 8.4 and Redis 7 with one command. | [docker.com](https://www.docker.com/products/docker-desktop/) |
| **A code editor** (recommended) | Edits files such as `.env`. | You will create and edit the `.env` file. | [Visual Studio Code](https://code.visualstudio.com/) |

> [!IMPORTANT]
> **Node.js version matters.** Prisma 7 requires Node.js **20.19+**, **22.12+** or **24+**. Older versions (for example 18.x or 20.10) will fail. Installing the current **LTS** release from nodejs.org is the safest choice.

**Verify the installations.** Close and reopen your terminal after installing, then run:

```bash
node --version          # should print v20.19.x or newer, v22.12.x or newer, or v24.x
npm --version           # should print a version number, e.g. 10.x or 11.x
git --version           # should print e.g. git version 2.x
docker --version        # should print e.g. Docker version 2x.x
docker compose version  # should print e.g. Docker Compose version v2.x
```

If a command prints *"not recognized"* or *"command not found"*, the tool is not installed or the terminal was opened before installing. Reopen the terminal, or reinstall the tool.

> [!TIP]
> On Windows and macOS, **Docker Desktop must be running** (look for the whale icon in the taskbar or menu bar) before you use any `docker` command.

You will also need, for full functionality:

- A **Gmail account with 2-Step Verification**, used to send verification codes. See [`EMAIL_USER` and `EMAIL_PASS`](#email_user-and-email_pass).
- A **Google Cloud** account (free), used for Google Sign-In. See [`AUTH_GOOGLE_ID` and `NEXT_PUBLIC_AUTH_GOOGLE_ID`](#auth_google_id-and-next_public_auth_google_id).

### Step 1: Clone the Repository

"Cloning" downloads a copy of the project to your computer.

```bash
# Go to a folder where you keep projects (example: your home folder)
cd ~

# Download the project
git clone https://github.com/mohammad-abu-haded/e3rafni.git

# Enter the project folder. All remaining commands run from here.
cd e3rafni
```

> [!TIP]
> In VS Code you can open this folder with **File → Open Folder…**, then open a built-in terminal with **Terminal → New Terminal**. It will already be inside the project folder.

### Step 2: Install Dependencies

The project uses **npm** (it ships a `package-lock.json`). Run:

```bash
npm ci
```

**What this does:** it reads `package-lock.json` and downloads the exact versions of every library E3rafni depends on (Next.js, React, Prisma, Socket.IO and so on) into a new `node_modules/` folder. It can take a few minutes.

> If `npm ci` reports that `package.json` and `package-lock.json` are out of sync, run `npm install` instead.

### Step 3: Start MySQL and Redis

- **MySQL** is the main database. It permanently stores users, rooms, rounds, secret words, cards and results.
- **Redis** is a very fast in-memory store. E3rafni uses it for data that must expire automatically: **email verification codes (5 minutes)**, **password-reset tokens (5 minutes)** and **rate-limit counters**. Without Redis, sign-up, login and password reset will not work.

#### Option A: Docker (recommended)

The included `docker-compose.yml` starts both services, preconfigured to match the `.env` template in the next step:

| Service | Image | Port | Credentials |
|---|---|---|---|
| `mysql` | `mysql:8.4` | `3306` | database `e3rafni`, user `e3rafni_user`, password `e3rafni_password` (root password `rootpassword`) |
| `redis` | `redis:7-alpine` | `6379` | none (local only), persistence enabled with AOF |

On its first start, MySQL also runs `mysql/init.sql`. It grants `e3rafni_user` the privileges Prisma needs to run migrations, which include creating **database triggers** and a temporary "shadow" database.

```bash
# Start both containers in the background
docker compose up -d

# Check that both are "running" (MySQL may say "starting" for ~20 seconds the first time)
docker compose ps
```

**Verify MySQL:**

```bash
docker exec -it mysql mysql -u e3rafni_user -pe3rafni_password -e "SHOW DATABASES;"
```

You should see `e3rafni` in the list. *(There is no space between `-p` and the password. That is intentional.)*

**Verify Redis:**

```bash
docker exec -it redis redis-cli ping
```

You should see `PONG`.

> [!WARNING]
> The credentials in `docker-compose.yml` are **for local development only**. Never use them on a server reachable from the internet.

Useful Docker commands:

```bash
docker compose stop        # stop the containers (data is kept)
docker compose start       # start them again
docker compose down        # remove the containers (data is kept in Docker volumes)
docker compose down -v     # remove the containers AND delete all database/Redis data
```

<details>
<summary><b>Option B: Install MySQL and Redis manually (without Docker)</b></summary>

<br />

**MySQL 8.4**

1. Download and install **MySQL Community Server 8.4 LTS** from [dev.mysql.com/downloads/mysql](https://dev.mysql.com/downloads/mysql/). Remember the **root password** you choose during installation.
2. Open the MySQL client as root:
   ```bash
   mysql -u root -p
   ```
3. Create the database and user. These match the `.env` template, and you can choose your own password:
   ```sql
   CREATE DATABASE e3rafni;
   CREATE USER 'e3rafni_user'@'localhost' IDENTIFIED BY 'e3rafni_password';
   -- Prisma migrations create triggers and a temporary shadow database,
   -- so the development user needs broad privileges (same as mysql/init.sql):
   GRANT ALL PRIVILEGES ON *.* TO 'e3rafni_user'@'localhost';
   FLUSH PRIVILEGES;
   EXIT;
   ```
4. Verify:
   ```bash
   mysql -u e3rafni_user -p -e "SHOW DATABASES;"
   ```

**Redis 7**

- **macOS** (with [Homebrew](https://brew.sh)): `brew install redis` then `brew services start redis`
- **Ubuntu/Debian:** `sudo apt install redis-server` then `sudo systemctl start redis-server`
- **Windows:** Redis does not officially support Windows. Use Docker (Option A), or install Redis inside [WSL](https://learn.microsoft.com/windows/wsl/install) using the Ubuntu commands above.
- Official guide: [redis.io/docs/latest/operate/oss_and_stack/install](https://redis.io/docs/latest/operate/oss_and_stack/install/)

Verify with `redis-cli ping`. It should print `PONG`.

</details>

### Step 4: Configure Environment Variables

**Environment variables** are settings the application reads at startup: database addresses, secret keys, email credentials and so on. E3rafni reads **all** of them from a **single file named `.env`** in the project's root folder. Next.js, the Socket.IO server (`node --env-file=.env`) and the Prisma CLI (`prisma.config.ts`) all load this same file.

> [!CAUTION]
> `.env` contains **secrets**. It is already excluded by `.gitignore` and must **never** be committed to Git, uploaded or shared. If a secret is ever exposed, replace it immediately (generate a new JWT secret, revoke the Gmail App Password, and so on).

#### 4.1 Create the `.env` file

Create an empty file called exactly `.env` (with a leading dot and no extension) in the project root:

**Windows (PowerShell):**

```powershell
New-Item -Path .env -ItemType File
```

**macOS / Linux:**

```bash
touch .env
```

Open it in your editor. In VS Code, run `code .env`, or click the file in the sidebar. Paste the template below.

> [!WARNING]
> **Windows users:** if you create the file with Notepad, it may silently save it as `.env.txt`. Using the PowerShell command above (or VS Code) avoids this. To check, run `Get-ChildItem -Force`: the list must show `.env`, not `.env.txt`.

#### 4.2 The template

```env
MySQL_URL="mysql://e3rafni_user:e3rafni_password@localhost:3306/e3rafni"
REDIS_URL="redis://localhost:6379"
JWT_SECRET=""
EMAIL_USER=""
EMAIL_PASS=""
AUTH_GOOGLE_ID=""
NEXT_PUBLIC_AUTH_GOOGLE_ID=""
NEXT_PUBLIC_SOCKET_URL=""
SOCKET_PORT=""
CLIENT_URL=""
```

> [!IMPORTANT]
> Variable names are **case-sensitive**. `MySQL_URL` must be written exactly like this, with a capital `M`, `SQL` and `URL`, and a lower-case `y`.

#### 4.3 Overview

| Variable | Required | Secret? | Used by | Local value |
|---|:---:|:---:|---|---|
| `MySQL_URL` | Yes | **Secret** | Next.js, Socket.IO server, Prisma CLI | `mysql://e3rafni_user:e3rafni_password@localhost:3306/e3rafni` |
| `REDIS_URL` | Yes | **Secret** | Next.js | `redis://localhost:6379` |
| `JWT_SECRET` | Yes | **Secret** | Next.js, Socket.IO server | a long random string ([generate](#jwt_secret)) |
| `EMAIL_USER` | Yes* | Private | Next.js | `your.address@gmail.com` |
| `EMAIL_PASS` | Yes* | **Secret** | Next.js | 16-character Gmail App Password |
| `AUTH_GOOGLE_ID` | Yes** | Not secret | Next.js (server) | `1234567890-abc….apps.googleusercontent.com` |
| `NEXT_PUBLIC_AUTH_GOOGLE_ID` | Yes** | Public | Browser | same value as `AUTH_GOOGLE_ID` |
| `NEXT_PUBLIC_SOCKET_URL` | Yes | Public | Browser | `http://localhost:3001` |
| `SOCKET_PORT` | Yes | Not secret | Socket.IO server | `3001` |
| `CLIENT_URL` | Yes | Not secret | Socket.IO server | `http://localhost:3000` |

<sub>\* Required for email sign-up and password reset. &nbsp; \*\* Required for Google Sign-In.</sub>

> **Public vs. private:** any variable whose name starts with **`NEXT_PUBLIC_`** is copied into the JavaScript sent to the browser, so **anyone can read it**. Only non-sensitive values belong there. Every other variable stays on the server. Because `NEXT_PUBLIC_*` values are inserted when the dev server starts or the app is built, **restart `npm run dev`** after changing them.

#### 4.4 Each variable in detail

##### `MySQL_URL`

**What it is for:** the connection address of the MySQL database. Prisma uses it to run migrations, and the app uses it (through the MariaDB driver adapter) for every database query.

**Structure:**

```text
mysql://USERNAME:PASSWORD@HOST:PORT/DATABASE
        │        │        │    │    └─ e3rafni            (database name)
        │        │        │    └────── 3306               (MySQL's default port)
        │        │        └─────────── localhost          (MySQL runs on your machine)
        │        └──────────────────── e3rafni_password
        └───────────────────────────── e3rafni_user
```

**What to put in it:** if you use the repository's Docker Compose setup (Step 3, Option A), **keep the template value unchanged**. It already matches `docker-compose.yml`. If you installed MySQL manually with your own user and password, replace those parts.

**Special characters:** if your password contains characters such as `@ : / ? # % &`, they must be **URL-encoded**. For example, `@` becomes `%40`, `#` becomes `%23`, `/` becomes `%2F`, `:` becomes `%3A` and `%` becomes `%25`. So the password `p@ss#1` becomes `p%40ss%231`. You can encode a value with Node.js:

```bash
node -e "console.log(encodeURIComponent('p@ss#1'))"
```

**Secret:** yes, because it contains the database password.

##### `REDIS_URL`

**What it is for:** the connection address of Redis, used for OTP codes, password-reset tokens and rate-limit counters.

**What to put in it:** `redis://localhost:6379`, which is the template value. It works with the Docker setup and with a default local Redis install. If your Redis has a password, use `redis://:YOUR_PASSWORD@localhost:6379`.

**Secret:** treat it as secret if it contains a password.

##### `JWT_SECRET`

**What it is for:** the key used to **sign and verify** login sessions (JSON Web Tokens, algorithm HS256, valid for 30 days). The Next.js app signs a token when a user logs in. Both the app and the Socket.IO server verify it on every request or connection.

**Why it must be strong and private:** anyone who knows this value can forge a valid session for **any** user. Use a long random value, never reuse it between projects, and never share it. Both processes must use the **same** value, which they do automatically because they read the same `.env`. The app refuses to start if it is missing (`JWT_SECRET is not configured`).

**How to generate it** (works on Windows, macOS and Linux):

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copy the output (128 hexadecimal characters) between the quotes:

```env
JWT_SECRET="paste-the-generated-value-here"
```

Changing it later logs everyone out, because existing tokens stop being valid.

**Secret:** yes, highly sensitive.

##### `EMAIL_USER` and `EMAIL_PASS`

**What they are for:** E3rafni sends 6-digit verification codes (sign-up and password reset) through **Gmail SMTP** using Nodemailer (`service: "gmail"`). `EMAIL_USER` is the Gmail address that sends the emails, which recipients see as *"E3rafni" &lt;your address&gt;*. `EMAIL_PASS` is a **Google App Password** for that account.

> [!CAUTION]
> **Do not use your regular Gmail password.** It will not work, and you should never place it in a file. Google requires a dedicated **App Password**, which you can revoke at any time without affecting your account.

**How to get an App Password:**

1. Sign in to the Gmail account you want to send from (a dedicated account for the project is a good idea).
2. Turn on **2-Step Verification**: go to [myaccount.google.com/security](https://myaccount.google.com/security), open **2-Step Verification** and follow the steps. App Passwords are only available once it is on.
3. Open [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords). You can also find it by searching *"App passwords"* in your Google Account settings.
4. Enter a name such as `E3rafni local` and click **Create**.
5. Google shows a **16-character password** (displayed in groups of four). Copy it. It is only shown once.
6. Fill in `.env`, writing the password **without spaces**:

```env
EMAIL_USER="your.address@gmail.com"
EMAIL_PASS="abcdefghijklmnop"
```

> If the *App passwords* page says the setting is unavailable, 2-Step Verification is not on yet, or (for Google Workspace accounts) your administrator has disabled App Passwords.

**Secret:** `EMAIL_PASS` is secret. `EMAIL_USER` is not secret, but keep it private.

##### `AUTH_GOOGLE_ID` and `NEXT_PUBLIC_AUTH_GOOGLE_ID`

**What they are for:** Google Sign-In uses the **Google Identity Services** button.

- `NEXT_PUBLIC_AUTH_GOOGLE_ID` is read **in the browser** to display the *Continue with Google* button and request an ID token.
- `AUTH_GOOGLE_ID` is read **on the server** (`/api/auth/google`) to verify that the ID token was issued for *this* application (the token's "audience").

There are two variables because only `NEXT_PUBLIC_` variables reach the browser. **Both must contain the same OAuth Client ID.** A Client ID is not a secret (it is visible in every Google login popup). No client *secret* is needed, because the app only verifies ID tokens.

**How to create a Google OAuth Client ID:**

1. Open the [Google Cloud Console](https://console.cloud.google.com/) and sign in.
2. **Create a project:** click the project selector at the top, then **New Project**. Name it (for example `E3rafni`) and click **Create**. Make sure it is selected.
3. **Configure the consent screen:** go to **APIs & Services → OAuth consent screen** (in newer consoles: **Google Auth Platform**) and click **Get started**.
   - **App name:** `E3rafni`. **User support email:** your email.
   - **Audience:** **External**.
   - **Contact information:** your email. Accept the policy and click **Create**.
   - While the app is in **Testing** mode, add your own Google account (and your friends') under **Audience → Test users**.
4. **Create the client:** go to **APIs & Services → Credentials → Create credentials → OAuth client ID** (or **Google Auth Platform → Clients → Create client**).
   - **Application type:** **Web application**.
   - **Name:** `E3rafni local`.
   - **Authorized JavaScript origins:** add **both**:
     - `http://localhost`
     - `http://localhost:3000`
   - **Authorized redirect URIs:** leave empty. The Google Identity Services button returns the credential directly to the page, so no redirect URI is used.
   - Click **Create**.
5. Copy the **Client ID** (it ends with `.apps.googleusercontent.com`) into **both** variables:

```env
AUTH_GOOGLE_ID="1234567890-abcdefg.apps.googleusercontent.com"
NEXT_PUBLIC_AUTH_GOOGLE_ID="1234567890-abcdefg.apps.googleusercontent.com"
```

> Changes to authorized origins can take a few minutes (occasionally longer) to take effect. Always open the app at **`http://localhost:3000`**, not `127.0.0.1:3000`, unless you also add that origin.

**Secret:** no, but there's no reason to share it unnecessarily.

##### `NEXT_PUBLIC_SOCKET_URL`, `SOCKET_PORT` and `CLIENT_URL`

These three variables connect the browser to the **Socket.IO server**, which runs as a **separate process** from Next.js. Here is how the code uses them:

| Variable | Read by | Exact usage in the code |
|---|---|---|
| `SOCKET_PORT` | `socket-server.ts` | `new Server(Number(process.env.SOCKET_PORT), …)` is the port the Socket.IO server listens on. |
| `CLIENT_URL` | `socket-server.ts` | `cors: { origin: process.env.CLIENT_URL, credentials: true }` is the **only browser origin** allowed to connect, with cookies. |
| `NEXT_PUBLIC_SOCKET_URL` | Browser components | `io(process.env.NEXT_PUBLIC_SOCKET_URL, { withCredentials: true })` is the address the browser connects to. |

The code has **no built-in defaults**, so all three must be set. The values must agree with each other:

- `SOCKET_PORT` can be any free port **other than `3000`**, which Next.js uses. **`3001`** is a sensible choice.
- `NEXT_PUBLIC_SOCKET_URL` must point to that same port: `http://localhost:3001`.
- `CLIENT_URL` must be **exactly** the address you open the app at, which is `http://localhost:3000`: with `http://`, with the port, and **without a trailing slash**.

```env
NEXT_PUBLIC_SOCKET_URL="http://localhost:3001"
SOCKET_PORT="3001"
CLIENT_URL="http://localhost:3000"
```

**How authentication works over the socket:** the browser sends the `token` login cookie with the connection (`withCredentials: true`), and the socket server verifies it with `JWT_SECRET`. Browsers share cookies between ports of the same host, so the app and the socket server must both use **`localhost`** and not mix `localhost` with `127.0.0.1`.

**Secret:** none of these three is secret.

#### 4.5 A complete example

```env
MySQL_URL="mysql://e3rafni_user:e3rafni_password@localhost:3306/e3rafni"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="<128-character value generated with the node crypto command>"
EMAIL_USER="your.address@gmail.com"
EMAIL_PASS="<16-character Gmail App Password, no spaces>"
AUTH_GOOGLE_ID="<your-client-id>.apps.googleusercontent.com"
NEXT_PUBLIC_AUTH_GOOGLE_ID="<your-client-id>.apps.googleusercontent.com"
NEXT_PUBLIC_SOCKET_URL="http://localhost:3001"
SOCKET_PORT="3001"
CLIENT_URL="http://localhost:3000"
```

### Step 5: Set Up the Database with Prisma

**Prisma** is the tool E3rafni uses to talk to MySQL. Two things must happen before the first run:

1. **Migrations** create all the tables, relations and capacity triggers in the `e3rafni` database, from the SQL files in `prisma/migrations/`.
2. **Client generation** creates the type-safe database client in `app/generated/prisma/`. This folder is git-ignored and **does not exist after cloning**, so you must generate it, or the app will fail with a *module not found* error.

Make sure MySQL is running (Step 3) and `.env` is filled in (Step 4), then run:

```bash
# 1. Apply all existing migrations to the database
npx prisma migrate deploy

# 2. Generate the Prisma Client into app/generated/prisma
npx prisma generate
```

**Verify:** `npx prisma migrate status` should report that the database schema is up to date. You can also browse the tables visually with:

```bash
npx prisma studio
```

<details>
<summary><b>Notes for contributors changing the schema</b></summary>

<br />

- When you change `prisma/schema.prisma`, create a new migration with `npx prisma migrate dev --name describe_your_change`, then run `npx prisma generate`. `migrate dev` uses a temporary shadow database, which is why the development user needs broad privileges.
- `npx prisma migrate reset` **deletes all data** and re-applies every migration. Use it only on a local database.
- The project has no seed script. Data is created through the application (sign up, create a room, and so on).

</details>

### Step 6: Run E3rafni

E3rafni needs **two processes running at the same time**, so open **two terminals**, both inside the project folder.

**Terminal 1: Next.js app** (pages and REST API)

```bash
npm run dev
```

This starts the Next.js development server (`next dev --webpack`) at **http://localhost:3000**. Wait until it prints *Ready*.

**Terminal 2: Socket.IO server** (real-time updates)

```bash
npm run socket
```

This runs `node --env-file=.env --import=tsx socket-server.ts`. It loads `.env` and starts the Socket.IO server on `SOCKET_PORT` (for example `3001`). It prints nothing when it starts successfully. Leave it running.

Now open **[http://localhost:3000](http://localhost:3000)** in your browser. You will be redirected to the login page.

> To stop either server, click its terminal and press <kbd>Ctrl</kbd> + <kbd>C</kbd>. Keep the MySQL and Redis containers running while you use the app.

<details>
<summary><b>Production build (optional)</b></summary>

<br />

```bash
npm run build    # compile an optimized production build
npm start        # serve it (Next.js)
npm run socket   # in another terminal: the Socket.IO server
```

In production (`NODE_ENV=production`), authentication cookies are marked `Secure`, so the app must be served over **HTTPS**. Update `CLIENT_URL`, `NEXT_PUBLIC_SOCKET_URL` and the Google authorized origins to your real domain, and rebuild after changing any `NEXT_PUBLIC_*` value.

</details>

### Step 7: Verify Everything Works

1. **Sign up** at `/signup` with your email. A 6-digit code should arrive from your Gmail sender address (check spam). Enter it and add a profile photo, or skip that step.
2. **Google Sign-In:** log out, then use *Continue with Google* on `/login`.
3. **Create a room** at `/rooms/create`. Optionally add a card such as *Change My Word*.
4. **Test real time:** open a **private/incognito window** (or another browser), sign up a second and third account, and join the room using its code. The member list should update in the first window **without refreshing**, which confirms the Socket.IO connection works.
5. As the owner, **choose a ruler**. As the ruler, **choose two players**, enter their words and **start the round**. Each player should see only the opponent's word.

---

## Available Scripts

| Command | What it runs | Purpose |
|---|---|---|
| `npm run dev` | `next dev --webpack` | Start the Next.js development server on port 3000 (Webpack is used for the SVG loader) |
| `npm run socket` | `node --env-file=.env --import=tsx socket-server.ts` | Start the Socket.IO server on `SOCKET_PORT` |
| `npm run build` | `next build` | Create a production build |
| `npm start` | `next start` | Serve the production build |
| `npm run lint` | `eslint` | Lint the codebase |

Common Prisma CLI commands:

| Command | Purpose |
|---|---|
| `npx prisma migrate deploy` | Apply all pending migrations |
| `npx prisma generate` | Generate the Prisma Client into `app/generated/prisma` |
| `npx prisma migrate status` | Show which migrations are applied |
| `npx prisma migrate dev --name <name>` | Create and apply a new migration after a schema change |
| `npx prisma studio` | Open a visual database browser |

---

## API Reference

All endpoints live under `/api`, accept and return **JSON** (except the profile-image upload, which uses `multipart/form-data`), and use a consistent response envelope:

```jsonc
{ "success": true,  "message": "…", "data": { /* optional */ } }
{ "success": false, "message": "…" }   // human-readable message in Arabic
```

**Authentication:** endpoints marked with a lock require the `token` cookie that is set at login. The browser sends it automatically. `{roomCode}` is case-insensitive.

Common status codes: `200` OK · `201` Created · `400` Bad request · `401` Not authenticated · `403` Not allowed · `404` Not found · `409` Conflict with the current round state · `422` Validation error · `429` Rate limited · `500` Server error.

### Authentication

| Method | Endpoint | Auth | Request body | Description |
|---|---|:---:|---|---|
| `POST` | `/api/auth/signup` | – | `{ name, email, password }` | Validates the input (name ≤ 50 characters, strong password), stores a pending sign-up in Redis and emails a 6-digit OTP. Rate limited, with a 90-second resend cooldown. |
| `POST` | `/api/auth/signup/resend-otp` | – | `{ email }` | Sends a new OTP for a pending sign-up. |
| `POST` | `/api/auth/verify-email` | – | `{ email, otp }` | Verifies the OTP, creates the user and sets the `token` cookie. |
| `POST` | `/api/auth/login` | – | `{ email, password }` | Email/password login and sets the `token` cookie. Rate limited per IP and per email. |
| `POST` | `/api/auth/google` | – | `{ credential }` | Verifies a Google ID token, signs in or creates the account, and sets the `token` cookie. |
| `POST` | `/api/auth/logout` | – | – | Clears the `token` cookie. |
| `POST` | `/api/auth/forgot-password/send-otp` | – | `{ email }` | Emails a password-reset OTP. Always responds the same way, so it does not reveal whether an account exists. |
| `POST` | `/api/auth/forgot-password/verify-otp` | – | `{ email, otp }` | Verifies the OTP and sets a single-use `password-reset-token` cookie (5 minutes, scoped to the reset endpoint). |
| `POST` | `/api/auth/reset-password` | Reset cookie | `{ password, confirmPassword }` | Sets the new password, consumes the reset token and logs the user out. |

### User

| Method | Endpoint | Auth | Request body | Description |
|---|---|:---:|---|---|
| `GET` | `/api/user/profile` | 🔒 | – | Current user's `id`, `name`, `email`, profile image and `createdAt`. |
| `PATCH` | `/api/user/profile` | 🔒 | `{ name }` | Updates the display name. |
| `GET` | `/api/user/profile-image` | 🔒 | – | URL of the current profile picture (`404` if none). |
| `POST` | `/api/user/profile-image` | 🔒 | form-data `image` (JPEG/PNG/WebP, ≤ 5 MB) | Uploads a new profile picture. |
| `GET` | `/api/user/match-history` | 🔒 | – | The user's round results (room, round number, opponent, result, date). |

### Rooms

| Method | Endpoint | Auth | Request body / query | Description |
|---|---|:---:|---|---|
| `POST` | `/api/rooms` | 🔒 | `{ name, isPrivate, capacity, cards: [{ title, description, color, maxPerPlayer }] }` | Creates a room (with optional cards) and returns it, including its code. `201`. |
| `GET` | `/api/rooms/public?page=1` | 🔒 | – | Paginated list of active public rooms: `{ rooms, total, page, limit }` (10 per page). |
| `GET` | `/api/rooms/my?page=1` | 🔒 | – | Paginated list of the user's active rooms, in the same shape. |
| `GET` | `/api/rooms/{roomCode}` | 🔒 | – | Room details (members only, otherwise `403`). |
| `POST` | `/api/rooms/{roomCode}/join` | 🔒 | – | Joins the room (subject to capacity). Rate limited. |
| `POST` | `/api/rooms/{roomCode}/leave` | 🔒 | – | Leaves the room. If the caller is the owner, the room is **finished**. |
| `GET` | `/api/rooms/{roomCode}/members` | 🔒 | – | Room members with their wins and round statistics. |
| `GET` | `/api/rooms/{roomCode}/cards/usage` | 🔒 | – | The room's cards with per-player usage counts. |

### Rounds

| Method | Endpoint | Auth | Request body | Description |
|---|---|:---:|---|---|
| `GET` | `/api/rooms/{roomCode}/rounds` | 🔒 | – | The room's current round (`data` is `null` if there is none). |
| `POST` | `/api/rooms/{roomCode}/rounds` | 🔒 Owner | `{ rulerId }` | Creates the next round with this ruler (`201`), or changes the ruler of a waiting round (`200`). |
| `POST` | `/api/rooms/{roomCode}/rounds/start` | 🔒 Ruler | `{ player1, player2, viewers: number[], player1Word, player2Word, roundDuration, turnDuration? }` | Starts the round. Durations are in seconds, and the round must allow at least two turns. |
| `GET` | `/api/rooms/{roomCode}/rounds/members` | 🔒 | – | Members of the current round and their roles. |
| `GET` | `/api/rooms/{roomCode}/rounds/members/{memberId}` | 🔒 | – | A single round member. |
| `GET` | `/api/rooms/{roomCode}/rounds/words` | 🔒 | – | The secret words the caller is allowed to see: `{ visiblePlayerWords: [{ playerId, word }] }` (see [Who Sees Which Word](#who-sees-which-word)). |
| `PATCH` | `/api/rooms/{roomCode}/rounds/players/{playerId}/word` | 🔒 Ruler | `{ word }` | Changes a player's secret word (≤ 100 characters) during the round. |
| `POST` | `/api/rooms/{roomCode}/rounds/players/cards/{cardId}/use` | 🔒 Player | – | Plays a card in the current round (`409` if the limit is reached or the card was already used this round). |
| `POST` | `/api/rooms/{roomCode}/rounds/end` | 🔒 Owner or ruler | `[{ playerId, result: "WIN" \| "LOSS" \| "DRAW" }, …]` (two entries) | Records the results, finishes the round and updates the win counts. |

---

## Socket.IO Events

The Socket.IO server (`socket-server.ts`) authenticates every connection by reading the `token` cookie from the handshake and verifying it with `JWT_SECRET`. Unauthenticated connections are rejected with `Unauthorized`. Clients join a Socket.IO room named after the **room code**, and events are broadcast only to that room.

### Client → Server

| Event | Arguments | Sent by | Server behaviour |
|---|---|---|---|
| `join-room` | `roomCode` | Room page, round page (on connect) | Adds the socket to the room channel and notifies the others with `room:members-updated`. |
| `server:room-ended` | `roomCode` | Room owner ending the room | If the sender is the **room owner**, broadcasts `room:ended` to the other members. |
| `server:room-member-left` | `roomCode` | A member leaving the room | Broadcasts `room:member-left` to the room. |
| `server:round-ruler-updated` | `roomCode` | Owner after choosing or changing the ruler | Broadcasts `round:ruler-updated` to the room. |
| `server:round-started` | `roomCode` | Ruler after starting the round | Broadcasts `round:started` to the room. |
| `server:round-ended` | `roomCode` | Ruler or owner after recording the results | If the sender is the **room owner or round ruler**, broadcasts `round:ended` to the other members. |
| `round:player-word-updated` | `roomCode, playerId` | Ruler after changing a word | Broadcasts `player:word-updated` to the room. |
| `round:card-used` | `roomCode, userId, cardId` | Player after playing a card | Broadcasts `card:used` to the room. |

### Server → Client

| Event | Payload | Client reaction |
|---|---|---|
| `room:members-updated` | `{ message }` | Refresh the member list. |
| `room:member-left` | – | Refresh the member list. |
| `room:ended` | – | The room was finished by its owner. Leave the room view. |
| `round:ruler-updated` | – | Refresh the current round and its ruler. |
| `round:started` | – | Load the live round. |
| `player:word-updated` | `playerId` | Re-fetch the visible words. |
| `card:used` | `userId, cardId` | Refresh card usage and show the played card. |
| `round:ended` | – | Show the round results and return to the room. |

---

## Database Overview

The schema (`prisma/schema.prisma`) targets **MySQL** and uses composite keys to tie round data to valid room and round membership.

```mermaid
erDiagram
    Users ||--o{ Rooms : owns
    Users ||--o{ RoomMembers : "joins as"
    Rooms ||--o{ RoomMembers : has
    Rooms ||--o{ Rounds : has
    Rooms ||--o{ Cards : defines
    Rounds ||--o{ RoundMembers : includes
    RoomMembers ||--o{ RoundMembers : "takes part as"
    Rounds ||--o{ RoundWords : has
    RoundMembers ||--o| RoundWords : "is assigned"
    RoundMembers ||--o{ PlayerCardUsages : plays
    Cards ||--o{ PlayerCardUsages : "is used in"
    RoundMembers ||--o| RoundPlayerResults : receives

    Users {
        int id PK
        enum role "USER or ADMIN"
        string name
        string email UK
        string password "nullable, bcrypt hash"
        string googleId UK "nullable"
        string picture "nullable"
        datetime createdAt
    }
    Rooms {
        int id PK
        string name
        string code UK "8 characters"
        int ownerId FK
        boolean isPrivate
        int capacity "default 10"
        enum status "ACTIVE or FINISHED"
        int currentRound
        datetime createdAt
    }
    Cards {
        string id PK "cuid"
        int roomId FK
        string title
        string description
        string color
        int maxPerPlayer
    }
    RoomMembers {
        int roomId PK
        int userId PK
        int wins "default 0"
        enum status "ACTIVE or LEFT"
    }
    Rounds {
        int id PK
        int roomId FK
        int roundNumber "unique per room"
        int roundDuration "seconds"
        int turnDuration "seconds, default 20"
        enum status "WAITING, PLAYING, FINISHED"
        datetime startedAt
    }
    RoundMembers {
        int roundId PK
        int userId PK
        int roomId FK
        enum type "PLAYER, VIEWER, RULER"
    }
    RoundWords {
        int id PK
        int roundId FK
        int playerId FK
        string word
    }
    PlayerCardUsages {
        int id PK
        int roomId
        int roundId FK
        int userId FK
        string cardId FK
        datetime usedAt
    }
    RoundPlayerResults {
        int roundId PK
        int userId PK
        enum result "WIN, LOSS, DRAW"
        datetime createdAt
    }
```

**Database-level integrity:**

- The **`check_room_capacity`** and **`check_room_capacity_on_update`** triggers reject any insert or re-activation in `RoomMembers` that would push a room past its `capacity` (`SQLSTATE 45000: Room is full`).
- `@@unique([roomId, roundNumber])` guarantees round numbers are unique within a room. `@@unique([roundId, playerId])` guarantees one word per player per round.
- Cascading deletes keep rounds, members, words, card usages and results consistent with their parent records.

---

## Security

| Area | Implementation |
|---|---|
| **Passwords** | bcrypt hashes. A strength policy is enforced on sign-up and reset. |
| **Sessions** | HS256 JWT (`id`, `role`, `name`), valid for 30 days, in an `httpOnly`, `SameSite=Strict` cookie that is `Secure` in production. |
| **Route protection** | `middleware.ts` redirects unauthenticated users away from protected pages, and every protected API handler verifies the token itself. |
| **OTP codes** | 6 digits from Node's cryptographically secure `crypto.randomInt`, stored **hashed** in Redis with a 5-minute expiry. |
| **Password reset** | After OTP verification, a random 32-byte token is issued. Only its SHA-256 hash is stored in Redis. It is single-use (atomically consumed), expires in 5 minutes, and is sent in an `httpOnly` cookie scoped to `/api/auth/reset-password`. |
| **Account enumeration** | The forgot-password endpoint responds identically whether or not an account exists. |
| **Rate limiting** | Redis counters per **IP** and per **email** for login, OTP send and verify, password reset, and room joining. |
| **Google Sign-In** | ID tokens are verified server-side with `google-auth-library` against `AUTH_GOOGLE_ID`. |
| **Real-time auth** | Socket.IO connections require a valid JWT cookie, and CORS is limited to `CLIENT_URL`. |
| **Secret-word privacy** | Word visibility is decided on the server according to the caller's role in the round. |
| **Uploads** | Profile images are restricted to JPEG, PNG and WebP up to 5 MB, and saved under random UUID filenames. |
| **Secrets** | All credentials are kept in a git-ignored `.env`. Only `NEXT_PUBLIC_*` values reach the browser. |

---

## Troubleshooting

<details>
<summary><b>MySQL connection errors</b> (<code>ECONNREFUSED 3306</code>, <code>Can't reach database server</code>, <code>Access denied</code>)</summary>

<br />

- **Cause:** MySQL is not running, is still starting, or the credentials in `MySQL_URL` don't match the database.
- **Diagnose:** `docker compose ps` should show `mysql` as running. Look at `docker compose logs mysql` for errors. Test the login with `docker exec -it mysql mysql -u e3rafni_user -pe3rafni_password -e "SELECT 1;"`.
- **Fix:** start it with `docker compose up -d` and wait about 20 seconds on the first start. Make sure `MySQL_URL` uses user `e3rafni_user`, password `e3rafni_password`, host `localhost`, port `3306` and database `e3rafni`, and that special characters in custom passwords are URL-encoded. If another MySQL is already installed on your computer and uses port 3306, stop it or see *Port already in use* below.

</details>

<details>
<summary><b>Migration fails while creating triggers</b> (<code>You do not have the SUPER privilege</code>, or permission denied to create the shadow database)</summary>

<br />

- **Cause:** the database user lacks the privileges needed for triggers or for the shadow database. With Docker this happens when the MySQL data volume was created **before** `mysql/init.sql` existed or ran, because the script only runs on the **first** initialization.
- **Fix (Docker):** recreate the volume. **This deletes local data.**
  ```bash
  docker compose down -v
  docker compose up -d
  npx prisma migrate deploy
  ```
- **Fix (manual MySQL):** run the `GRANT ALL PRIVILEGES …` statement from [Option B](#step-3-start-mysql-and-redis) as root.

</details>

<details>
<summary><b>Redis connection errors</b> (<code>ECONNREFUSED 127.0.0.1:6379</code>, sign-up or login returns "حدث خطأ ما")</summary>

<br />

- **Cause:** Redis is not running, or `REDIS_URL` is wrong.
- **Diagnose:** `docker exec -it redis redis-cli ping` should print `PONG`.
- **Fix:** `docker compose up -d`, and check that `REDIS_URL="redis://localhost:6379"`.

</details>

<details>
<summary><b>Missing environment variables</b> (the app crashes at start, or features fail silently)</summary>

<br />

- **Cause:** `.env` is missing, misnamed (for example `.env.txt`), not in the project root, or has a misspelled variable name.
- **Diagnose:** the file must be named exactly `.env` and sit next to `package.json`. On Windows run `Get-ChildItem -Force`; on macOS/Linux run `ls -a`. Compare every name with the [template](#42-the-template), remembering that `MySQL_URL` is case-sensitive.
- **Fix:** correct the file and **restart both** `npm run dev` and `npm run socket`. Environment variables are only read at startup.

</details>

<details>
<summary><b>JWT errors</b> (<code>JWT_SECRET is not configured</code>, endless redirect to /login, socket <code>Unauthorized</code>)</summary>

<br />

- **Cause:** `JWT_SECRET` is empty, or it was changed after you logged in, which makes existing tokens invalid.
- **Fix:** generate a secret with the [command above](#jwt_secret), restart both servers, then log in again. If the problem persists, clear the site's cookies for `localhost`.

</details>

<details>
<summary><b>Google Sign-In errors</b> (<code>origin_mismatch</code>, <code>The given origin is not allowed</code>, button missing, <code>401</code> from <code>/api/auth/google</code>)</summary>

<br />

- **`origin_mismatch` / origin not allowed:** add `http://localhost` and `http://localhost:3000` under **Authorized JavaScript origins**, open the app at `http://localhost:3000` exactly, and wait a few minutes for Google to apply the change.
- **Button missing:** `NEXT_PUBLIC_AUTH_GOOGLE_ID` is empty. Set it and **restart `npm run dev`**. Browser extensions that block third-party scripts can also hide the button.
- **`401` from the API:** `AUTH_GOOGLE_ID` and `NEXT_PUBLIC_AUTH_GOOGLE_ID` differ. They must be the same Client ID.
- **"Access blocked" / app not verified:** while the app is in *Testing*, add your account under **Audience → Test users**.
- **"تعذر تسجيل الدخول باستخدام Google…":** this email already has an E3rafni account created with a password. Sign in with email and password instead.

</details>

<details>
<summary><b>Email / OTP errors</b> (<code>Invalid login: 535-5.7.8 Username and Password not accepted</code>, "فشل إرسال رمز التحقق")</summary>

<br />

- **Cause:** `EMAIL_PASS` is your normal Gmail password, the App Password is wrong or revoked, or 2-Step Verification is off.
- **Fix:** create a new [App Password](#email_user-and-email_pass), paste it **without spaces**, make sure `EMAIL_USER` is the same Gmail account, and restart `npm run dev`.
- **Code never arrives:** check the spam folder. Codes expire after 5 minutes, and resending is allowed after 90 seconds.

</details>

<details>
<summary><b>Prisma errors</b> (<code>Cannot find module '@/app/generated/prisma/client'</code>, <code>The table … does not exist</code>, <code>datasource.url</code> missing)</summary>

<br />

- **Generated client missing:** run `npx prisma generate`. It must be re-run after every schema change and after a fresh clone.
- **Tables missing:** run `npx prisma migrate deploy`. Check with `npx prisma migrate status`.
- **URL missing or undefined:** `prisma.config.ts` reads `MySQL_URL` from `.env`. Check the exact spelling and that you run the command from the project root.
- **Unsupported Node.js version:** upgrade to Node 20.19+, 22.12+ or 24+.

</details>

<details>
<summary><b>Port already in use</b> (<code>EADDRINUSE</code>, Docker <code>port is already allocated</code>)</summary>

<br />

- **Cause:** another program is using port `3000`, `3001`, `3306` or `6379`. This is often an old dev server or a locally installed MySQL or Redis.
- **Find it:** on Windows, `netstat -ano | findstr :3000`; on macOS/Linux, `lsof -i :3000`.
- **Fix:** stop that program. For the Socket.IO server you can also choose another port: update `SOCKET_PORT` **and** `NEXT_PUBLIC_SOCKET_URL` together, then restart both servers. For MySQL or Redis, stop the locally installed service so the Docker containers can bind their ports.

</details>

<details>
<summary><b>Real-time updates not working</b> (members don't appear without refreshing, console shows Socket.IO errors)</summary>

<br />

- **Socket server not running:** make sure `npm run socket` is running in its own terminal.
- **Wrong URL or port:** `NEXT_PUBLIC_SOCKET_URL` must use the same port as `SOCKET_PORT` (for example `http://localhost:3001` and `3001`). Restart `npm run dev` after changing it.
- **`Unauthorized` connect error:** you are not logged in, or `JWT_SECRET` changed. Log in again.
- **`localhost` vs `127.0.0.1`:** use `localhost` everywhere. A cookie set on `localhost` is not sent to `127.0.0.1`.

</details>

<details>
<summary><b>CORS errors</b> (<code>blocked by CORS policy</code> for <code>/socket.io/</code>)</summary>

<br />

- **Cause:** the page's origin does not exactly match `CLIENT_URL`.
- **Fix:** set `CLIENT_URL="http://localhost:3000"`, with no trailing slash and the same host and port you see in the address bar, then restart `npm run socket`.

</details>

<details>
<summary><b>Requests fail with "تعذر معالجة الطلب" (could not process the request)</b></summary>

<br />

- **Cause:** for rate limiting, the auth endpoints read the client IP from the `X-Forwarded-For` request header (and some also check `X-Real-IP`), and reject requests where it is missing.
- **Fix:** access the app directly through `npm run dev` / `npm start` at `http://localhost:3000`. If you place E3rafni behind a reverse proxy (Nginx, a load balancer and so on), configure the proxy to forward the `X-Forwarded-For` header.

</details>

<details>
<summary><b>Dependency installation fails</b> (<code>npm ci</code> / <code>npm install</code> errors, <code>EBADENGINE</code>)</summary>

<br />

- **`EBADENGINE` / unsupported engine:** your Node.js version is too old. Install the current LTS from [nodejs.org](https://nodejs.org).
- **`npm ci` lockfile mismatch:** run `npm install`.
- **Network or permission errors:** retry on a stable connection. Do not use `sudo` with npm. If the install is corrupted, delete `node_modules` and run `npm ci` again.

</details>

---

## License

E3rafni is released under the **[MIT License](LICENSE)**.

Copyright © 2026 **Mohammad Abu Haded**.

---

## Author

<div align="center">

**Mohammad Abu Haded**

[![GitHub](https://img.shields.io/badge/GitHub-mohammad--abu--haded-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mohammad-abu-haded)

<sub>If you enjoy E3rafni, consider giving the repository a star.</sub>

</div>
