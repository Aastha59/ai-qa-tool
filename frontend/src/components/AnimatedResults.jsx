// src/components/AnimatedResults.jsx
import React from 'react';

export default function AnimatedResults({ results }) {
  if (!results) return null;

  return (
    <div className="animated-results">
      <h2>Analysis Results</h2>
      <ul>
        {results.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
