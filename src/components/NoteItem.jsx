import React, { useState } from 'react';

export default function NoteItem({ notes, setNotes, note, deleteNoteHandler }) {
    const [editingId, setEditingId] = useState(null);
    const [editedText, setEditedText] = useState(note.text);
    const formatDateTime = (iso) => {
        const date = new Date(iso);
        return date.toLocaleString(undefined, {
            year: "numeric",
            month: "short",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
        });
    };
    const saveNoteHandler = () => {
        setNotes(notes.map(n => n.id === editingId ? {...n, text: editedText, updatedAt : new Date().toISOString()} : n ))
        setEditingId(null);
    }
    return (
         editingId === note.id ? (
            <div className="note-item" style={{ width: "400px", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "10px", border: "1px solid #ccc", borderRadius: "5px", marginBottom: "10px" }}>
                <div className="note-meta" style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <span>{formatDateTime(note.updatedAt)}</span>
                    <div className="note-options">
                        <button className="delete-btn" onClick={() => deleteNoteHandler(note.id)}>Delete</button>
                        <button className="save-btn" onClick={saveNoteHandler}>Save</button>
                    </div>
                </div>
                <div className="editing-note">
                    <textarea name="note-text" id="" defaultValue={note.text} onChange={(e) => setEditedText(e.target.value)}></textarea>
                </div>
            </div>
        ) : (
            <div className="note-item" style={{ width: "400px", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "10px", border: "1px solid #ccc", borderRadius: "5px", marginBottom: "10px" }}>
                <div className="note-meta" style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <span>{formatDateTime(note.updatedAt)}</span>
                    <div className="note-options">
                        <button className="delete-btn" onClick={() => deleteNoteHandler(note.id)}>Delete</button>
                        <button className="edit-btn" onClick={() => setEditingId(note.id)}>Edit</button>
                    </div>
                </div>
                <div className="note">
                    {note.text}
                </div>
            </div>
        )
        
        
    )
}