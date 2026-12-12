import reactLogo from './assets/react.svg'
import './App.css'
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import About from './components/About'
import React, { useState } from 'react'
import Alert from './components/Alert'
import { BrowserRouter as Router, Routes, Route } from "react-router";


function App() {
  const [darkMode, setDarkMode] = useState(false); // false = light mode

  const [alert, setAlert] = useState(null);
  const showAlert = (message, type) => {
    setAlert({
      message,
      type,
    });
    setTimeout(() => {
      setAlert(null)
    }, 2000);
  };

  const toggleMode = () => {
    if (darkMode) {
      document.body.style.backgroundColor = 'white';
      showAlert(
        "Light Mode has been activated",
        "success"
      );
    }
    else {
      document.body.style.backgroundColor = '#042743';
      showAlert(
        "Dark Mode has been activated",
        "success"
      )
    }
    setDarkMode(!darkMode);
  };

  return (
    <>
      <Router>
        <Navbar
          title="TextUtils"
          aboutText="About TextUtils"
          darkMode={darkMode}
          toggleMode={toggleMode}
        />
        <Alert alert={alert} />

        <Routes>
          <Route path="/"
            element={<TextForm heading='Enter text' darkMode={darkMode} />} />

          <Route path="/about" element={<About darkMode={darkMode} />} />
        </Routes>
      </Router>
      {/* <About /> */}

    </>
  );
}

export default App

