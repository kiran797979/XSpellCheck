import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [inputText, setInputText] = useState('');
  const [suggestion, setSuggestion] = useState('');

  const customDictionary = {
    teh: "the",
    wrok: "work",
    fot: "for",
    exampl: "example"
  };

  const handleTextChange = (e) => {
    const text = e.target.value;
    setInputText(text);

    // If input is empty, show no suggestion
    if (!text.trim()) {
      setSuggestion('');
      return;
    }

    // Split text into words and check for first misspelled word
    const words = text.toLowerCase().split(/\s+/);
    
    for (let word of words) {
      // Remove punctuation for checking
      const cleanWord = word.replace(/[^\w]/g, '');
      
      if (customDictionary[cleanWord]) {
        setSuggestion(`Did you mean: ${customDictionary[cleanWord]}?`);
        return;
      }
    }

    // If no misspelled words found, show no suggestion
    setSuggestion('');
  };

  return (
    <div className="app-container">
      <h1 className="app-heading">XSpellCheck</h1>
      <textarea
        className="text-input"
        value={inputText}
        onChange={handleTextChange}
        placeholder="Type your text here..."
      />
      {suggestion && (
        <div className="suggestion-text">
          {suggestion}
        </div>
      )}
    </div>
  );
};

export default App;
