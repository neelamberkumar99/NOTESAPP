const API_URL = 'http://localhost:3000';

const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesList = document.getElementById('notesList');
const emptyMessage = document.getElementById('emptyMessage');

// Fetch and display all notes on page load
document.addEventListener('DOMContentLoaded', fetchNotes);

// Event listener for Add button
addBtn.addEventListener('click', addNote);

// Event listener for Enter key in textarea
noteInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && e.ctrlKey) {
    addNote();
  }
});

/**
 * Fetch all notes from the backend
 */
async function fetchNotes() {
  try {
    const response = await fetch(`${API_URL}/notes`);
    if (!response.ok) {
      throw new Error('Failed to fetch notes');
    }
    const notes = await response.json();
    displayNotes(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    emptyMessage.textContent = 'Error loading notes. Please try again.';
    emptyMessage.classList.remove('hidden');
  }
}

/**
 * Display notes in the UI
 */
function displayNotes(notes) {
  notesList.innerHTML = '';

  if (notes.length === 0) {
    emptyMessage.classList.remove('hidden');
  } else {
    emptyMessage.classList.add('hidden');
    notes.forEach((note) => {
      const noteElement = createNoteElement(note);
      notesList.appendChild(noteElement);
    });
  }
}

/**
 * Create a note element
 */
function createNoteElement(note) {
  const noteItem = document.createElement('div');
  noteItem.className = 'note-item';
  noteItem.id = `note-${note.id}`;

  const contentDiv = document.createElement('div');
  contentDiv.className = 'note-content';

  const textP = document.createElement('p');
  textP.className = 'note-text';
  textP.textContent = note.content;

  const timeP = document.createElement('p');
  timeP.className = 'note-time';
  timeP.textContent = note.createdAt;

  contentDiv.appendChild(textP);
  contentDiv.appendChild(timeP);

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn-delete';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => deleteNote(note.id));

  noteItem.appendChild(contentDiv);
  noteItem.appendChild(deleteBtn);

  return noteItem;
}

/**
 * Add a new note
 */
async function addNote() {
  const content = noteInput.value.trim();

  if (!content) {
    alert('Please enter a note before adding.');
    return;
  }

  try {
    const response = await fetch(`${API_URL}/notes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ content })
    });

    if (!response.ok) {
      throw new Error('Failed to add note');
    }

    const newNote = await response.json();
    const noteElement = createNoteElement(newNote);
    notesList.appendChild(noteElement);
    emptyMessage.classList.add('hidden');
    noteInput.value = '';
    noteInput.focus();
  } catch (error) {
    console.error('Error adding note:', error);
    alert('Error adding note. Please try again.');
  }
}

/**
 * Delete a note
 */
async function deleteNote(id) {
  if (!confirm('Are you sure you want to delete this note?')) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/notes/${id}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error('Failed to delete note');
    }

    const noteElement = document.getElementById(`note-${id}`);
    if (noteElement) {
      noteElement.remove();
    }

    // Fetch notes again to check if empty
    const notesResponse = await fetch(`${API_URL}/notes`);
    const notes = await notesResponse.json();
    if (notes.length === 0) {
      emptyMessage.classList.remove('hidden');
    }
  } catch (error) {
    console.error('Error deleting note:', error);
    alert('Error deleting note. Please try again.');
  }
}
