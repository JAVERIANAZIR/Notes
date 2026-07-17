const STORAGE_KEY = 'notes-app-items';

const form = document.querySelector('#note-form');
const titleInput = document.querySelector('#title');
const contentInput = document.querySelector('#content');
const notesList = document.querySelector('#notes-list');
const noteCount = document.querySelector('#note-count');
const charCount = document.querySelector('#char-count');
const clearAllButton = document.querySelector('#clear-all');

let notes = loadNotes();

function loadNotes() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveNotes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function updateCharacterCount() {
  charCount.textContent = `${contentInput.value.length} characters`;
}

function renderNotes() {
  notesList.innerHTML = '';

  if (notes.length === 0) {
    notesList.innerHTML = '<div class="empty-state">No notes yet. Start by writing one above.</div>';
  } else {
    notes
      .slice()
      .reverse()
      .forEach((note) => {
        const card = document.createElement('article');
        card.className = 'note-card';

        const top = document.createElement('div');
        top.className = 'note-card__top';

        const meta = document.createElement('span');
        meta.textContent = new Date(note.createdAt).toLocaleString();

        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.className = 'icon-button';
        removeButton.textContent = 'Delete';
        removeButton.addEventListener('click', () => deleteNote(note.id));

        top.append(meta, removeButton);

        const heading = document.createElement('h3');
        heading.textContent = note.title;

        const copy = document.createElement('p');
        copy.textContent = note.content;

        card.append(top, heading, copy);
        notesList.appendChild(card);
      });
  }

  noteCount.textContent = `${notes.length} saved`;
}

function deleteNote(id) {
  notes = notes.filter((note) => note.id !== id);
  saveNotes();
  renderNotes();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  if (!title || !content) {
    return;
  }

  notes.push({
    id: Date.now(),
    title,
    content,
    createdAt: new Date().toISOString(),
  });

  saveNotes();
  form.reset();
  updateCharacterCount();
  renderNotes();
});

clearAllButton.addEventListener('click', () => {
  if (notes.length === 0) {
    return;
  }

  const confirmed = window.confirm('Delete all notes?');
  if (!confirmed) {
    return;
  }

  notes = [];
  saveNotes();
  renderNotes();
});

contentInput.addEventListener('input', updateCharacterCount);

updateCharacterCount();
renderNotes();
