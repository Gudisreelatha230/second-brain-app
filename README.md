import { useState } from "react";
import "./App.css";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [notes, setNotes] = useState([]);

  const handleSaveNote = () => {
    if (!title || !content) return;

    const newNote = {
      id: Date.now(),
      title,
      content,
      tags: tags.split(",").map(t => t.trim()),
    };

    setNotes([...notes, newNote]);
    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <div className="app">
      <h1>Second Brain App</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      />

      <button onClick={handleSaveNote}>Save Note</button>

      <h2>Notes</h2>
      {notes.length === 0 && <p>No notes yet</p>}

      {notes.map((note) => (
        <div key={note.id} className="note">
          <h3>{note.title}</h3>
          <p>{note.content}</p>
          <small>{note.tags.join(", ")}</small>
        </div>
      ))}
    </div>
  );
}

export default App;
