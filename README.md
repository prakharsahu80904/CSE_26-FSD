# CSE_26-FSD — Full Stack Development Repository

A structured collection of **CSE-26 Full Stack Development (FSD)** college assignments and practicals covering HTML, CSS, JavaScript, Node.js core modules (`fs`, `http`), Express.js REST APIs, GraphQL, and MongoDB/Mongoose.

> **Attribution Notice:**  
> - [`Assignment-02/Library-Management-System`](./Assignment-02/Library-Management-System) is my own implementation ([`@prakharsahu80904`](https://github.com/prakharsahu80904)).  
> - `Assignment/`, `Assignment 1/`, `Assignment 3/`, `Assignment 4/`, `Assignment 5/`, and the practical folders (`ORDERED list/`, `Form/`, `Javascript/`, `FSModule/`, `http-Server/`, `Backened/`, `experiment-5/`, `Exp-5.2-Post/`) are referenced and transferred with credit from **[rohitgupta1234-gif/FSD_CSE-26](https://github.com/rohitgupta1234-gif/FSD_CSE-26)** (authored by **Rohit Gupta**). Original files and their internal documentation are preserved intact.

---

## Table of Contents

- [Repository Structure](#repository-structure)
- [Assignments](#assignments)
- [Practicals & Experiments](#practicals--experiments)
- [Technologies Used](#technologies-used)
- [How to Run](#how-to-run)
  - [Running Assignments](#running-assignments)
  - [Running Practicals](#running-practicals)
- [Prerequisites](#prerequisites)
- [Notes on Excluded Files](#notes-on-excluded-files)
- [Credits & Attribution](#credits--attribution)

---

## Repository Structure

```text
CSE_26-FSD/
├── .gitignore
├── README.md
├── Assignment/                 # Earlier standalone Assignment 1 script & deps
├── Assignment 1/               # Product Management REST API (MVC + UI + Jest)
├── Assignment-02/              # Library Management System (my implementation)
│   └── Library-Management-System/
├── Assignment 3/               # Static File & Custom Header Server (Node http)
├── Assignment 4/               # Railway Ticket Booking GraphQL API
├── Assignment 5/               # Student Records REST API (MongoDB/Mongoose)
├── ORDERED list/               # HTML lists and tables practical
├── Form/                       # HTML form practical
├── Javascript/                 # Core JavaScript practicals
├── FSModule/                   # Node.js fs module server practical
├── http-Server/                # Node.js built-in http & GraphQL practicals
├── Backened/                   # Async JS, callbacks, promises, fs, GraphQL
├── experiment-5/               # Express GET & Products mini-app
└── Exp-5.2-Post/               # Express POST practical
```

---

## Assignments

| # | Folder | Title | Tech Stack | Storage | Tests | Source / Authorship |
|---|---|---|---|---|---|---|
| **1** | [`Assignment 1`](./Assignment%201) | **Product Management REST API** *(also see earlier script in [`Assignment/Assignment-1.js`](./Assignment/Assignment-1.js))* | Node.js, Express.js, HTML, CSS, JavaScript | In-memory | Jest + Supertest | Reference repo ([`FSD_CSE-26`](https://github.com/rohitgupta1234-gif/FSD_CSE-26)) |
| **2** | [`Assignment-02/Library-Management-System`](./Assignment-02/Library-Management-System) | **Library Management System** | Node.js, Express.js (`^5.2.1`), HTML, CSS, JavaScript | In-memory | — | **Original** ([`@prakharsahu80904`](https://github.com/prakharsahu80904)) |
| **3** | [`Assignment 3`](./Assignment%203) | **Static File & Custom Header Server** | Built-in Node.js `http` module, HTML, CSS, JavaScript | Static / In-memory | `node --test` | Reference repo ([`FSD_CSE-26`](https://github.com/rohitgupta1234-gif/FSD_CSE-26)) |
| **4** | [`Assignment 4`](./Assignment%204) | **Railway Ticket Booking GraphQL API (`RailConnect`)** | Node.js, Express.js, `express-graphql`, GraphQL, HTML, CSS, JavaScript | In-memory | Jest + Supertest | Reference repo ([`FSD_CSE-26`](https://github.com/rohitgupta1234-gif/FSD_CSE-26)) |
| **5** | [`Assignment 5`](./Assignment%205) | **Student Records REST API (`StudentHub`)** | Node.js, Express.js, MongoDB, Mongoose, HTML, CSS, JavaScript | MongoDB | Jest + Supertest | Reference repo ([`FSD_CSE-26`](https://github.com/rohitgupta1234-gif/FSD_CSE-26)) |

### Quick Assignment Overview

- **Assignment 1:** Full CRUD REST API for products (`/products`, `/products/:id`, `/products/category/:category`) with MVC structure, validation, centralized error handling, responsive dashboard, and Jest tests.
- **Assignment 2 (`Assignment-02/Library-Management-System`):** Full-stack library app with `GET`, `POST`, `PUT`, and `DELETE` endpoints on `/api/books`, served alongside a responsive browser UI (`public/index.html`, `public/style.css`, `public/script.js`).
- **Assignment 3:** Zero-dependency Node.js `http.createServer()` server handling plain text (`/`), HTML (`/about`), JSON (`/info`), custom headers, `404` responses, and an interactive `/dashboard`.
- **Assignment 4:** Multi-relational GraphQL API (`Train`, `Passenger`, `Booking`, enums, input types, nested resolvers, PNR generation, cancellation) with GraphiQL at `/graphql` and the `RailConnect` UI.
- **Assignment 5:** Persistent MongoDB/Mongoose REST API (`/students`) with schema validation, unique email handling, `ObjectId` checks, `?minAge=` filtering, `.env.example`, and the `StudentHub` dashboard.

---

## Practicals & Experiments

| Folder | Topic | Contents | Technologies |
|---|---|---|---|
| [`ORDERED list`](./ORDERED%20list) | HTML Lists & Tables | `index.html`, `table.html` | HTML |
| [`Form`](./Form) | HTML Forms | `index.html` | HTML |
| [`Javascript`](./Javascript) | JavaScript Basics | `1.js`, `2.js`, `3.js`, `4.js`, `arry_fun.js`, `SetTimeOut.js` | JavaScript |
| [`FSModule`](./FSModule) | Node.js File System Module | `server.js`, `home.html`, `about.html`, `contact.html`, `package.json`, `package-lock.json` | Node.js (`fs`, `http`), HTML |
| [`http-Server`](./http-Server) | Node.js HTTP & Intro GraphQL | `server.js`, `server1.js`, `index.html`, `GraphQL-API-Exp4.js` | Node.js (`http`), HTML, GraphQL |
| [`Backened`](./Backened) | Async JS, Callbacks, Promises, FS & GraphQL | `Asynchronous.js`, `call_back_hell.js`, `promise.js`, `readWrite.js`, `fileWrite.js`, `write_file.js`, `server.js`, `server1.js`, HTML/text samples, `Graph-AQL/`, `project/` | Node.js, Express.js, GraphQL, HTML |
| [`experiment-5`](./experiment-5) | Express GET & Products App | `get.js`, `package.json`, `package-lock.json`, `Products/` (`server.js`, `index.html`, `package*.json`) | Node.js, Express.js, HTML |
| [`Exp-5.2-Post`](./Exp-5.2-Post) | Express POST Handling | `post.js`, `Post_press.js`, `package.json`, `package-lock.json` | Node.js, Express.js |

---

## Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
- **Backend & Runtime:** Node.js (`http`, `fs`, `path`), Express.js
- **APIs & Query Languages:** REST APIs (JSON), GraphQL (`express-graphql`, `graphql`)
- **Database:** MongoDB with Mongoose *(used in Assignment 5)*
- **Testing:** Jest + Supertest *(Assignments 1, 4, 5)*, Node.js built-in test runner `node --test` *(Assignment 3)*
- **Tooling:** npm, Git, GitHub

---

## How to Run

### Running Assignments

#### Assignments 1, 3, 4, and 5
Each of these folders includes `start` and `test` scripts in its `package.json`:

```bash
cd "Assignment 1"   # or "Assignment 3", "Assignment 4", "Assignment 5"
npm install         # optional for Assignment 3 (zero external dependencies)
npm start
npm test
```

> **Note for Assignment 5:** Copy `.env.example` to `.env` and configure `MONGODB_URI` (local MongoDB or MongoDB Atlas) before running `npm start`.

#### Assignment 2 (`Assignment-02/Library-Management-System`)
This project does not define an `npm start` script in `package.json`, so start it directly with Node.js:

```bash
cd "Assignment-02/Library-Management-System"
npm install
node server.js
```

Then open `http://localhost:3000` in your browser.

---

### Running Practicals

#### HTML Practicals (`ORDERED list`, `Form`)
Open any `.html` file directly in your browser (or use VS Code Live Server).

#### JavaScript & Node.js Scripts (`Javascript`, `http-Server`, `Backened`)
Run standalone scripts with Node.js:

```bash
node "Javascript/1.js"
node "http-Server/server.js"
node "Backened/promise.js"
```

#### Folders with `package.json` and `npm start` (`FSModule`, `Backened`, `Backened/project`, `experiment-5/Products`)
```bash
cd "FSModule"   # or "Backened", "Backened/project", "experiment-5/Products"
npm install
npm start
```

#### Express / GraphQL Scripts without `npm start`
```bash
# Experiment 5 (GET)
cd "experiment-5"
npm install
node get.js

# Experiment 5.2 (POST)
cd "Exp-5.2-Post"
npm install
node post.js            # or node Post_press.js

# Standalone earlier Assignment 1 script
cd "Assignment"
npm install
node Assignment-1.js

# GraphQL intro API
cd "Backened/Graph-AQL"
npm install
node Api.js
```

---

## Prerequisites

- **Node.js** `>= 18.0.0`
- **npm** (included with Node.js)
- **MongoDB** (local `mongod` or MongoDB Atlas URI — required only for `Assignment 5`)

---

## Notes on Excluded Files

To keep this repository clean and free of unnecessary or duplicate files:
- `node_modules/` directories are excluded via `.gitignore` (run `npm install` inside the folder you want to run).
- Compiled binaries (`*.exe`), editor temporary files (`tempCodeRunnerFile.*`), empty accidental files, unrelated C++ files, and duplicate snapshot folders from the reference repository were not imported.
- Assignment 2 versions from the reference repository were skipped so that my existing `Assignment-02/Library-Management-System` implementation is not duplicated.

---

## Credits & Attribution

- **Repository Owner (Assignment 2):** Prakhar Kumar Sahu — [@prakharsahu80904](https://github.com/prakharsahu80904)
- **Reference Repository (Assignments 1, 3, 4, 5 & Practical Folders):** Rohit Gupta — [rohitgupta1234-gif/FSD_CSE-26](https://github.com/rohitgupta1234-gif/FSD_CSE-26)
