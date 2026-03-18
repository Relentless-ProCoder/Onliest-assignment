import "../App.css";
import { useState, useEffect } from "react";

export default function Input({ inputText, setInputText }) {
    return (
           
            
        <div className="input_box">

            <textarea style={{display:"block", width: "400px"}} type="text" rows={3} value={inputText} onChange={(e) => { setInputText(e.target.value) }} />
        </div>
        
    )
}