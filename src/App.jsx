import React from "react"
import Navbar from "./Navbar"
import Main from "./MainContent"
import {useState} from "react"

export default function App() {
  const[darkMode,setDarkMode]=useState(false)
    function toggleDarkMode(){
        setDarkMode(prevState=>!prevState)
    }
    return (
        <div className="container">
            <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
            <Main  darkMode={darkMode}/>
        </div>
    )
}