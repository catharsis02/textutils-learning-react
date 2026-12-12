import React, { useState } from 'react'

export default function About({
    darkMode = false
}) {
    // const [myStyle, setMyStyle] = useState({
    //     color: 'black',
    //     backgroundColor: 'white'
    // })
    let myStyle = {
        color: darkMode ? 'white' : '#042743',
        backgroundColor: darkMode ? '#0d71c3' : 'white',
        border: !darkMode ? "1px white" : ""
    }
    return (
        <div className="container" style={{ color: darkMode ? 'white' : '#042743' }}>
            <h1 className='my-1'>About Us</h1>
            <div className={`accordion ${darkMode ? 'accordion--dark' : ''}`} id="accordionExample" style={myStyle}>
                <div className="accordion-item" >
                    <h2 className="accordion-header">
                        <button className={`accordion-button ${darkMode ? 'text-input--dark' : 'text-input--light'} collapsed`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne" style={myStyle}>
                            Analyze your text
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                            Get a quick word and character count, convert text to uppercase or lowercase, and preview your changes instantly.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className={`accordion-button ${darkMode ? 'text-input--dark' : 'text-input--light'} collapsed`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo" style={myStyle}>
                            Free to use
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                            TextUtils is free to use. Type or paste text and use its tools without signing up.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className={`accordion-button ${darkMode ? 'text-input--dark' : 'text-input--light'} collapsed`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree" style={myStyle}>
                            Browser compatible
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                            Use TextUtils in a modern browser on desktop or mobile. No installation is needed.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
