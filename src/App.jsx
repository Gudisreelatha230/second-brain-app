import { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState("Note");
  const [tags, setTags] = useState("");
  const [notes, setNotes] = useState([]);
  const [selectedTag, setSelectedTag] = useState("");

  const saveNote = () => {
    if (!title || !content) return;

    const newNote = {
      title,
      content,
      type,
      tags: tags.split(",").map(tag => tag.trim())
    };

    setNotes([...notes, newNote]);
    setTitle("");
    setContent("");
    setTags("");
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h1>Second Brain App</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ width: "100%", marginBottom: "8px" }}
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={e => setContent(e.target.value)}
        style={{ width: "100%", marginBottom: "8px" }}
      />

      <select
        value={type}
        onChange={e => setType(e.target.value)}
        style={{ width: "100%", marginBottom: "8px" }}
      >
        <option>Note</option>
        <option>Task</option>
        <option>Idea</option>
      </select>

      <input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={e => setTags(e.target.value)}
        style={{ width: "100%", marginBottom: "8px" }}
      />

      <button onClick={saveNote}>Save Note</button>

      <hr />

      <h2>Notes</h2>

      {/* TAG FILTER BUTTONS */}
      <div style={{ marginBottom: "10px" }}>
        <button onClick={() => setSelectedTag("")}>All</button>

        {[...new Set(notes.flatMap(note => note.tags))].map(tag => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            style={{ marginLeft: "5px" }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* NOTES LIST */}
      {notes
        .filter(
          note =>
            selectedTag === "" || note.tags.includes(selectedTag)
        )
        .map((note, index) => (
          <div key={index} style={{ marginBottom: "15px" }}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <p><b>Type:</b> {note.type}</p>
            <p><b>Tags:</b> {note.tags.join(", ")}</p>
          </div>
        ))}
    </div>
  );
}

export default App;