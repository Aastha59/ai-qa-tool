// src/pages/Home.jsx
import React, { useState } from 'react';
import AnimatedResults from '../components/AnimatedResults';
import { uploadProject } from '../api'; // your API helper

export default function Home() {
  const [file, setFile] = useState(null);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const onFileChange = async (event) => {
    const selectedFile = event.target.files[0];
    setFile(selectedFile);
    setError(null);

    try {
      const response = await uploadProject(selectedFile);
      setResults(response);  // assuming response contains results
    } catch (err) {
      setError('Failed to upload file');
    }
  };

  return (
    <div className="home-page">
      <h1>Upload your project zip</h1>
      <input type="file" accept=".zip" onChange={onFileChange} />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <AnimatedResults results={results} />
    </div>
  );
}
