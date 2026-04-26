# 📋 Contact Form with MongoDB (Local Setup)

A beginner-friendly full-stack mini project using **Node.js**, **Express**, **Mongoose**, and a plain **HTML + JS** frontend.

---

## 📁 Project Structure

```
new-2( backend)/
├── server.js       ← Express server + API route
├── User.js         ← Mongoose schema / model
├── index.html      ← Frontend (HTML + CSS + JS)
├── package.json    ← npm config + dependencies
└── README.md       ← This file
```

---

## ⚙️ Prerequisites

Make sure the following are installed on your machine:

| Tool | Download |
|------|----------|
| Node.js (v18+) | https://nodejs.org |
| MongoDB Community Server | https://www.mongodb.com/try/download/community |
| MongoDB Compass (GUI) | https://www.mongodb.com/try/download/compass |

---

## 🚀 How to Run (Step by Step)

### Step 1 — Start MongoDB

Open a **new terminal** and run:

```bash
mongod
```

> You should see a line like:  
> `waiting for connections on port 27017`  
> Keep this terminal open while working.

---

### Step 2 — Install Dependencies (first time only)

In the project folder run:

```bash
npm install
```

This installs `express`, `mongoose`, and `cors`.

---

### Step 3 — Start the Express Server

In the project folder, open **another terminal** and run:

```bash
node server.js
```

Expected output:
```
🌐 Server is running at http://localhost:5000
✅ Connected to MongoDB successfully!
```

---

### Step 4 — Open the Frontend

Simply **double-click** `index.html` to open it in your browser,  
or right-click → *Open with* → your preferred browser.

> No live server or build step needed — it's plain HTML.

---

### Step 5 — Submit the Form

1. Enter a **Name** and **Email** in the form.
2. Click **"Save to MongoDB →"**.
3. You will see a green success message on the page.
4. The terminal running `server.js` will also log the saved entry.

---

## 🔍 Verify Data in MongoDB Compass

1. Open **MongoDB Compass**.
2. In the connection field, paste:
   ```
   mongodb://127.0.0.1:27017
   ```
3. Click **Connect**.
4. In the left sidebar, open:
   ```
   mydatabase  →  users
   ```
5. You will see every submitted entry listed as a document, e.g.:
   ```json
   {
     "_id": "...",
     "name": "John Doe",
     "email": "john@example.com",
     "createdAt": "2026-04-26T..."
   }
   ```

---

## 🌐 API Reference

| Method | Endpoint   | Body (JSON)                   | Description         |
|--------|------------|-------------------------------|---------------------|
| GET    | `/`        | —                             | Health check        |
| POST   | `/add-user`| `{ "name": "", "email": "" }` | Save user to MongoDB|

### Example `fetch` call (already in `index.html`):

```js
const response = await fetch('http://localhost:5000/add-user', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'John', email: 'john@example.com' })
});
const result = await response.json();
console.log(result.message);
```

---

## ❗ Common Issues

| Problem | Fix |
|---------|-----|
| `ECONNREFUSED` on port 27017 | MongoDB is not running — start `mongod` first |
| `Cannot connect to server` in browser | `node server.js` is not running |
| Form submits but no alert | Check browser console for errors |
| Port 5000 in use | Change `PORT` in `server.js` to `5001` and update `fetch` URL in `index.html` |

---

## 🧰 Tech Stack

- **Backend**: Node.js, Express, Mongoose
- **Database**: MongoDB (local)
- **Frontend**: HTML5, CSS3, Vanilla JavaScript (`fetch` API)
