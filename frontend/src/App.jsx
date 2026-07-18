import React, { useState } from "react";
import FileUpload from "./components/FileUpload";
import ReviewReport from "./components/ReviewReport";

function App() {
  const [results, setResults] = useState(null);

  return (
    <div className="app-container">
      <h1>AI QA Tool</h1>
      <FileUpload onUploadComplete={setResults} />
      {results && <ReviewReport {...results} />}
    </div>
  );
}

export default App;
