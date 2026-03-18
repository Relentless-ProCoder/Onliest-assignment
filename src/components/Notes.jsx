import NoteItem from "./NoteItem"

export default function Notes({ notes, setNotes }) {
    const deleteNoteHandler = (id) => {
        setNotes(notes.filter(note => note.id !== id))
    }
    return (
        <div className="notes-list">
            {notes.map((note) => (
                <NoteItem key = {note.id} note={note} notes={notes} setNotes={setNotes} deleteNoteHandler={deleteNoteHandler} />
            ))}
        </div>
    )
}