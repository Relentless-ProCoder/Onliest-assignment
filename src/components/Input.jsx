import "../App.css";
import { useState, useEffect } from "react";

export default function Input({ inputText, setInputText , addNoteHandler }) {
    return (
           
            
        <div className="input-box">

            <textarea style={{display:"block", width: "60vw"}} type="text" placeholder="Enter your note here..." rows={3} value={inputText} onChange={(e) => { setInputText(e.target.value) }} onKeyDown={(e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    addNoteHandler();
                }
            }}/>
        </div>
        
    )
}