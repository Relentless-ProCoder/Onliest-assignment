# Notes App (React + Vite)

A simple notes app built with REACT + Vite

- Adding notes via an input box
- Deleting notes
- Editing existing notes (bonus)
- Persisting notes in **Local Storage**
- Preventing empty notes from being saved
- Timestamps for each note (bonus)
- Responsive UI with basic styling



## How it works

- Notes are stored as an array of objects in Local Storage under the key `notes_app.notes`.
- Each note has:
  - `id` (unique)
  - `text` (the note content)
  - `createdAt` (ISO timestamp)
  - `updatedAt` (ISO timestamp)
- The app reads saved notes on load and automatically updates Local Storage whenever notes change.