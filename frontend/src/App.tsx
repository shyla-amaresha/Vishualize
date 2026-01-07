import React, { useState } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Vishualize</h1>
        <p>Google Gen AI Integration</p>
      </header>
      <main>
        <ChatInterface />
      </main>
    </div>
  );
}

export default App;

