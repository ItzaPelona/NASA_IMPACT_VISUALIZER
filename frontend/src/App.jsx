import React from 'react'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import ScenarioControl from "./components/ScenarioControl.jsx";
//import ViewToggle from './components/ViewToggle.jsx'; // Import the new ViewToggle component
import ViewToggle from './components/viewToggle.jsx'
import ThreeGlobe from './components/ThreeGlobe';

export default function App() {
  
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'row', height: '90vh' }}>
        <div style={{ flex: 2, borderRight: '1px solid #ccc' }}>
          <ScenarioControl />
        </div>
        <div style={{ flex: 6, borderRight: '1px solid #ccc' }}>
          <ViewToggle />
        </div>
        <div style={{ flex: 2 }}>
          <ThreeGlobe />
        </div>
      </div>

    </>
  )
}
