import React, { useState, useEffect } from 'react';
import type { Note } from '../../../types';
import './NotesApp.css';

interface NotesAppProps {
  onClose: () => void;
}

const NotesApp: React.FC<NotesAppProps> = ({ onClose }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState<Note | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const STORAGE_KEY = 'ios-clone-notes';

  // Load notes from localStorage on mount
  useEffect(() => {
    const savedNotes = localStorage.getItem(STORAGE_KEY);
    if (savedNotes) {
      try {
        setNotes(JSON.parse(savedNotes));
      } catch (error) {
        console.error('Failed to load notes:', error);
      }
    }
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  }, [notes]);

  const handleNewNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '',
      content: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setCurrentNote(newNote);
    setTitle('');
    setContent('');
    setIsEditing(true);
  };

  const handleEditNote = (note: Note) => {
    setCurrentNote(note);
    setTitle(note.title);
    setContent(note.content);
    setIsEditing(true);
  };

  const handleSaveNote = () => {
    if (!currentNote) return;

    const updatedNote: Note = {
      ...currentNote,
      title: title.trim() || 'Untitled',
      content: content,
      updatedAt: Date.now(),
    };

    const existingIndex = notes.findIndex((n) => n.id === currentNote.id);
    let updatedNotes: Note[];

    if (existingIndex >= 0) {
      // Update existing note
      updatedNotes = [...notes];
      updatedNotes[existingIndex] = updatedNote;
    } else {
      // Add new note
      updatedNotes = [...notes, updatedNote];
    }

    setNotes(updatedNotes);
    setIsEditing(false);
    setCurrentNote(null);
    setTitle('');
    setContent('');
  };

  const handleDeleteNote = () => {
    if (!currentNote) return;

    if (window.confirm('Delete this note?')) {
      const updatedNotes = notes.filter((n) => n.id !== currentNote.id);
      setNotes(updatedNotes);
      setIsEditing(false);
      setCurrentNote(null);
      setTitle('');
      setContent('');
    }
  };

  const handleBack = () => {
    setIsEditing(false);
    setCurrentNote(null);
    setTitle('');
    setContent('');
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return date.toLocaleDateString('en-US', { weekday: 'short' });
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
  };

  const getNotePreview = (note: Note) => {
    const lines = note.content.split('\n').filter((line) => line.trim());
    if (lines.length > 0) {
      return lines[0].substring(0, 50) + (lines[0].length > 50 ? '...' : '');
    }
    return 'No additional text';
  };

  if (isEditing) {
    return (
      <div className="notes-app">
        <div className="notes-pad">
          <div className="notes-nav-bar">
            <button className="notes-nav-button" onClick={handleSaveNote}>
              Notes
            </button>
          </div>
          <div className="notes-editor">
            <input
              type="text"
              className="notes-title-input"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoFocus
            />
            <textarea
              className="notes-content-input"
              placeholder="Content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
            {currentNote && notes.findIndex((n) => n.id === currentNote.id) >= 0 && (
              <button className="notes-delete-button" onClick={handleDeleteNote}>
                Delete Note
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="notes-app">
      <div className="notes-pad">
        <div className="notes-nav-bar">
          <h1 className="notes-nav-title">Notes</h1>
          <button className="notes-nav-button notes-nav-button-right" onClick={handleNewNote}>
            +
          </button>
        </div>
        <div className="notes-list">
          {notes.length === 0 ? (
            <div className="notes-empty-state">
              <p>No Notes</p>
              <p className="notes-empty-hint">Tap + to create a new note</p>
            </div>
          ) : (
            <ul className="notes-list-items">
              {notes
                .sort((a, b) => b.updatedAt - a.updatedAt)
                .map((note) => (
                  <li
                    key={note.id}
                    className="notes-list-item"
                    onClick={() => handleEditNote(note)}
                  >
                    <div className="notes-list-item-title">
                      {note.title || 'Untitled'}
                    </div>
                    <div className="notes-list-item-preview">{getNotePreview(note)}</div>
                    <div className="notes-list-item-date">{formatDate(note.updatedAt)}</div>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesApp;

