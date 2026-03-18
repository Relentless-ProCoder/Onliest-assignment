import "./App.css";
import { useState, useEffect, use } from "react";
import Input from "./components/Input.jsx";
import Notes from "./components/Notes.jsx";

export default function App() {
    const [notes, setNotes] = useState(localStorage.getItem("notes") ? JSON.parse(localStorage.getItem("notes")) : [])
    const [inputText, setInputText] = useState("")

    // Save notes to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])


    const canAddNote = inputText.trim().length !== 0
    const addNoteHandler = () => {
        const newNote = {
            id: Date.now(),
            text: inputText.trim(),
            updatedAt: new Date().toISOString()

        }
        setNotes([newNote, ...notes])
        setInputText("")
    }

  

    return (
        <>
            <div className="container">
                <h1>Notes</h1>
                <div className="input" style={{display:"flex", flexDirection:"column", alignItems:"center"}}>
                    <Input inputText={inputText} setInputText={setInputText} addNoteHandler={addNoteHandler} />
                    <button className="add-note-btn" disabled={!canAddNote} onClick={addNoteHandler} style={{ margin: "10px", height: "30px" }}>Add Note</button>
                </div>
                <div className="notes-list">
                    <h4>{`My Notes (${notes.length})`}</h4>
                    <Notes notes={notes} setNotes={setNotes} />
                </div>
            </div>
        </>
    )


}