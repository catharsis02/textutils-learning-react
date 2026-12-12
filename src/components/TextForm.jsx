import React, { useState } from 'react'
export default function TextForm({
    heading = "",
    darkMode = false
}) {
    let [text, setText] = useState("");
    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
    }
    const handleLoClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
    }
    const handleClearText = () => {
        let newText = "";
        setText(newText);
    }
    const handleOnChange = (event) => {
        setText(event.target.value);
    }

    const countWords = () => {
        return text.match(/\S+/g)?.length ?? 0;
    }

    return (
        <>
            <div className="container" style={{ color: `${darkMode ? 'white' : 'black'}` }}>
                <div className="mb-3 my-3">
                    <h2><label htmlFor="textInput" className="form-label">{heading}</label></h2>
                    <textarea
                        className={`form-control ${darkMode ? 'text-input--dark' : 'text-input--light'}`}
                        id="textInput"
                        rows={8}
                        value={text}
                        onChange={handleOnChange}
                        style={{
                            color: `${darkMode ? 'white' : 'black'}`,
                            backgroundColor: `${darkMode ? '#0d71c3' : 'white'}`
                        }}
                        placeholder="Type something..."

                    />
                </div>
                <button type="button" className="btn btn-primary mx-1 my-1" disabled={text.length == 0} onClick={handleUpClick}>Convert to Uppercase</button>
                <button type="button" className="btn btn-primary mx-1 my-1" disabled={text.length == 0} onClick={handleLoClick}>Convert to Lowercase</button>
                <button type="button" className="btn btn-primary mx-1 my-1" disabled={text.length == 0} onClick={handleClearText}>Clear Text</button>
            </div>
            <div className="container my-3" style={{
                color: `${darkMode ? 'white' : 'black'}`
            }} >
                <h2>Your text summary</h2>
                <p> {countWords()} words, {text.length} characters</p>
                <p>{0.008 * countWords()} minute read</p>
                <h3>Preview</h3>
                <p>{text}</p>
            </div >
        </>
    )
}
