# Notes App - Full Stack Application

A simple full-stack Notes App built with HTML, CSS, JavaScript (Frontend) and Node.js with Express (Backend).

## Features

- ✅ Add new notes
- ✅ View all notes with timestamps
- ✅ Delete notes
- ✅ Real-time UI updates
- ✅ Clean and intuitive interface

## Project Structure

```
Notesapp/
├── backend/
│   ├── server.js
│   └── package.json
└── frontend/
    ├── index.html
    ├── style.css
    └── script.js
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```
   
   The server will run on `http://localhost:3000`

   **For development with auto-reload:**
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open the frontend directory in your browser or use a local server:
   
   **Option 1: Using VS Code Live Server**
   - Install the "Live Server" extension in VS Code
   - Right-click on `frontend/index.html` and select "Open with Live Server"
   
   **Option 2: Using Python's built-in server**
   ```bash
   cd frontend
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

   **Option 3: Using Node.js http-server**
   ```bash
   npm install -g http-server
   cd frontend
   http-server
   ```

## API Endpoints

### GET /notes
Returns all notes

**Response:**
```json
[
  {
    "id": 1,
    "content": "First note",
    "createdAt": "4/30/2026, 10:30:45 AM"
  }
]
```

### POST /notes
Add a new note

**Request Body:**
```json
{
  "content": "Your note content"
}
```

**Response:**
```json
{
  "id": 1,
  "content": "Your note content",
  "createdAt": "4/30/2026, 10:30:45 AM"
}
```

### DELETE /notes/:id
Delete a note by ID

**Response:**
```json
{
  "id": 1,
  "content": "Deleted note",
  "createdAt": "4/30/2026, 10:30:45 AM"
}
```

## How It Works

1. **On Page Load**: The frontend fetches all existing notes from the backend and displays them
2. **Adding a Note**: User enters content and clicks "Add Note" or presses Ctrl+Enter
3. **Deleting a Note**: User clicks the "Delete" button, gets a confirmation, and the note is removed
4. **Real-time Updates**: UI updates immediately after API responses

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+), Fetch API
- **Backend**: Node.js, Express.js, CORS middleware
- **Data Storage**: In-memory array (no database)
- **Port**: 3000 (Backend), 8000 or Live Server (Frontend)

## Key Concepts Covered

- REST API design and implementation
- HTTP methods (GET, POST, DELETE)
- CORS (Cross-Origin Resource Sharing)
- Fetch API for client-server communication
- Dynamic DOM manipulation
- JSON data handling
- Middleware in Express

## Notes

- This is a learning project with in-memory storage. Data will be lost on server restart.
- For production use, consider adding a database (MongoDB, PostgreSQL, etc.)
- CORS is enabled for development purposes
- The app uses simple validation for empty notes

## Future Enhancements

- Add database integration (MongoDB/PostgreSQL)
- Add user authentication
- Add note editing functionality
- Add categories/tags for notes
- Add search functionality
- Persist data with local storage fallback
