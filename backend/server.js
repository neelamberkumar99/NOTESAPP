const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// In-memory array to store notes
let notes = [];
let nextId = 1;

// Middleware
app.use(cors());
app.use(express.json());

// GET / - Basic health check / welcome message
app.get('/', (req, res) => {
  res.json({
    message: 'Notes API is running',
    endpoints: {
      getAllNotes: '/notes',
      getNoteById: '/notes/:id',
      createNote: 'POST /notes',
      deleteNote: 'DELETE /notes/:id'
    }
  });
});

// GET /notes - Retrieve all notes
app.get('/notes', (req, res) => {
  res.json(notes);
});

// GET /notes/:id - Retrieve a single note by id
app.get('/notes/:id', (req, res) => {
  const { id } = req.params;
  const note = notes.find(item => item.id === parseInt(id));

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }

  res.json(note);
});

// POST /notes - Add a new note
app.post('/notes', (req, res) => {
  const { content } = req.body;

  if (!content || content.trim() === '') {
    return res.status(400).json({ error: 'Note content cannot be empty' });
  }

  const newNote = {
    id: nextId++,
    content: content.trim(),
    createdAt: new Date().toLocaleString()
  };

  notes.push(newNote);
  res.status(201).json(newNote);
});

// DELETE /notes/:id - Delete a note by id
app.delete('/notes/:id', (req, res) => {
  const { id } = req.params;
  const index = notes.findIndex(note => note.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  const deletedNote = notes.splice(index, 1);
  res.json(deletedNote[0]);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
