import React, { useState } from 'react';
import "../App.css";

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
        setNotes(notes.map(n => n.id === editingId ? { ...n, text: editedText, updatedAt: new Date().toISOString() } : n))
        setEditingId(null);
    }
    return (
        editingId === note.id ? (
            <div className="note-item" style={{ width: "50vw", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "10px", border: "1px solid #ccc", borderRadius: "5px", marginBottom: "10px" }}>
                <div className="note-meta" style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <span className='timestamp'>{formatDateTime(note.updatedAt)}</span>
                    <div className="note-options">
                        <button className="delete-btn" onClick={() => deleteNoteHandler(note.id)} >🗑️</button>
                    </div>
                </div>
                <div className="editing-note">
                    <textarea name="note-text" id="" defaultValue={note.text} onChange={(e) => setEditedText(e.target.value)} onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            saveNoteHandler();
                        }
                    }} style={{ width: "100% " }}></textarea>
                </div>
                <button className="save-btn" onClick={saveNoteHandler} style={{ width: "50px", padding: "5px" }}>Save</button>
            </div>
        ) : (
            <div className="note-item" style={{ width: "50vw", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "10px", border: "1px solid #ccc", borderRadius: "5px", marginBottom: "10px" }}>
                <div className="note-meta" style={{ width: "100%", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                    <span className='timestamp'>{formatDateTime(note.updatedAt)}</span>
                    <div className="note-options" style={{ display: "flex", gap: "10px" }}>
                        <button className="delete-btn" onClick={() => deleteNoteHandler(note.id)}>Delete 🗑️</button>
                        <button className="edit-btn" onClick={() => setEditingId(note.id)}>Edit ✒️</button>
                    </div>
                </div>
                <div className="note">
                    {note.text}
                </div>
            </div>
        )


    )
}