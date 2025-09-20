import React from 'react';
import {useState} from 'react'
import './App.css'

function Switch() {
    const[state,setState]= useState(false);
    const toggleTheme = () => {
        setState((prev) => !prev);
    }
  return (
    <div className={state ?'dark' : 'light'}>
    
      <button onClick={toggleTheme}>Switch Theme</button>
    </div>
  )
}

export default Switch
