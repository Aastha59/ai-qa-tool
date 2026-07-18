// import React, { useState } from 'react';
// import { uploadProject } from '../api';

// function FileUpload({ onUploadComplete }) {
//   const [dragActive, setDragActive] = useState(false);
//   const [uploading, setUploading] = useState(false);

//   const onFileChange = async (e) => {
//     setUploading(true);
//     const file = e.target.files[0];
//     if (file) {
//       const results = await uploadProject(file);
//       onUploadComplete(results);
//     }
//     setUploading(false);
//   };

//   return (
//     <div className={`file-upload ${dragActive ? "active" : ""}`}>
//       <label className="upload-label">
//         <input
//           type="file"
//           accept=".zip"
//           style={{ display: 'none' }}
//           onChange={onFileChange}
//           disabled={uploading}
//         />
//         {uploading ? "Uploading..." : "Drag & drop or click to select your project zip"}
//       </label>
//     </div>
//   );
// }

// export default FileUpload;










import React, { useState } from 'react';
import { uploadProject } from '../api';

function FileUpload({ onUploadComplete }) {
  const [uploading, setUploading] = useState(false);
  const [projectFile, setProjectFile] = useState(null);
  const [docFile, setDocFile] = useState(null);

  const onProjectFileChange = (e) => {
    setProjectFile(e.target.files[0]);
  };

  const onDocFileChange = (e) => {
    setDocFile(e.target.files[0]);
  };

  const onUpload = async () => {
    if (!projectFile || !docFile) {
      alert("Please select both a project zip and a documentation file.");
      return;
    }
    setUploading(true);
    const results = await uploadProject(projectFile, docFile);
    onUploadComplete(results);
    setUploading(false);
  };

  return (
    <div className="file-upload">
      <label className="upload-label">
        Project zip file:
        <input
          type="file"
          accept=".zip"
          style={{ display: 'block' }}
          onChange={onProjectFileChange}
          disabled={uploading}
        />
      </label>
      <label className="upload-label">
        Documentation file (txt/md):
        <input
          type="file"
          accept=".txt,.md"
          style={{ display: 'block' }}
          onChange={onDocFileChange}
          disabled={uploading}
        />
      </label>
      <button
        type="button"
        className="btn"
        disabled={uploading || !projectFile || !docFile}
        onClick={onUpload}
      >
        {uploading ? "Uploading..." : "Upload for Review"}
      </button>
    </div>
  );
}

export default FileUpload;





// import React, { useState, useRef, useEffect } from 'react';
// // import { uploadProject } from '../api'; // Re-enable in your project
// // import '../styles.css'; // Re-enable in your project

// // --- MOCK FUNCTION ---
// // Replaced the '../api' import with a mock function so the component can run in this isolated preview.
// // In your real project, you can remove this and re-enable the original import.
// const uploadProject = async (projectFile, docFile) => {
//   console.log('Mock Upload Started...');
//   console.log('Project File:', projectFile.name);
//   console.log('Doc File:', docFile.name);
  
//   // Simulate a network delay
//   await new Promise((resolve) => setTimeout(resolve, 2500)); // Longer delay for animation effect
  
//   // Return mock data that the parent component might expect
//   const mockResults = {
//     scores: {
//       readability: Math.floor(Math.random() * 30 + 70), // Random score 70-100
//       performance: Math.floor(Math.random() * 30 + 70),
//       security: Math.floor(Math.random() * 30 + 70),
//       best_practices: Math.floor(Math.random() * 30 + 70),
//     },
//     suggestions: [
//       "(Mock Suggestion) Consider refactoring the 'User' class.",
//       "(Mock Suggestion) The 'checkPermissions' function has high complexity.",
//     ],
//     optimizedCode: "function mockOptimizedCode() {\n  // This is mock data\n  return true;\n}",
//   };
  
//   console.log('Mock Upload Complete.');
//   return mockResults;
// };
// // --- END MOCK FUNCTION ---


// // SVG Icons (updated for better visual weight)
// const ZipIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="64"
//     height="64"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="1.5"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className="icon-large"
//   >
//     <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
//     <line x1="12" y1="8" x2="12" y2="16"></line>
//     <line x1="9" y1="11" x2="15" y2="11"></line>
//   </svg>
// );

// const DocIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="64"
//     height="64"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="1.5"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className="icon-large"
//   >
//     <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
//     <polyline points="14 2 14 8 20 8"></polyline>
//     <line x1="16" y1="13" x2="8" y2="13"></line>
//     <line x1="16" y1="17" x2="8" y2="17"></line>
//     <polyline points="10 9 9 9 8 9"></polyline>
//   </svg>
// );

// // New Checkmark Icon for file selected state
// const CheckIcon = () => (
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     width="24"
//     height="24"
//     viewBox="0 0 24 24"
//     fill="none"
//     stroke="currentColor"
//     strokeWidth="2.5"
//     strokeLinecap="round"
//     strokeLinejoin="round"
//     className="icon-checkmark"
//   >
//     <polyline points="20 6 9 17 4 12"></polyline>
//   </svg>
// );


// function FileUpload({ onUploadComplete }) {
//   const [uploading, setUploading] = useState(false);
//   const [projectFile, setProjectFile] = useState(null);
//   const [docFile, setDocFile] = useState(null);
//   const [isDragging, setIsDragging] = useState(false); // Overall drag state
//   const [isProjectDragOver, setIsProjectDragOver] = useState(false); // Specific for project dropzone
//   const [isDocDragOver, setIsDocDragOver] = useState(false); // Specific for doc dropzone
//   const [isHoveringButton, setIsHoveringButton] = useState(false); // For button hover state

//   // Refs for dropzones to handle drag events more precisely
//   const projectDropRef = useRef(null);
//   const docDropRef = useRef(null);

//   const onProjectFileChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       setProjectFile(e.target.files[0]);
//     }
//   };

//   const onDocFileChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       setDocFile(e.target.files[0]);
//     }
//   };

//   const onUpload = async () => {
//     if (!projectFile || !docFile) {
//       alert('Please select both a project zip and a documentation file.'); // Consider a more stylish alert
//       return;
//     }
//     setUploading(true);
//     try {
//       const results = await uploadProject(projectFile, docFile);
//       onUploadComplete(results);
//     } catch (error) {
//       console.error("Upload failed:", error);
//       alert("Upload failed! Please try again."); // More robust error handling
//     } finally {
//       setUploading(false);
//       // Optionally reset files after successful upload
//       setProjectFile(null);
//       setDocFile(null);
//     }
//   };

//   // --- General Drag and Drop Handlers for the entire container ---
//   const handleContainerDragOver = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (!uploading) setIsDragging(true); // Indicate general drag over
//   };

//   const handleContainerDragLeave = (e) => {
//     e.preventDefault();
//     e.stopPropagation();
//     // Only set dragging to false if not hovering over a specific child drop zone
//     if (!e.currentTarget.contains(e.relatedTarget)) {
//         setIsDragging(false);
//         setIsProjectDragOver(false);
//         setIsDocDragOver(false);
//     }
//   };

//   // --- Specific Drop Zone Drag Handlers ---
//   const handleSpecificDragOver = (e, type) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (uploading) return;
//     if (type === 'project') setIsProjectDragOver(true);
//     if (type === 'doc') setIsDocDragOver(true);
//   };

//   const handleSpecificDragLeave = (e, type) => {
//     e.preventDefault();
//     e.stopPropagation();
//     if (type === 'project') setIsProjectDragOver(false);
//     if (type === 'doc') setIsDocDragOver(false);
//   };

//   const handleSpecificDrop = (e, type) => {
//     e.preventDefault();
//     e.stopPropagation();
//     setIsDragging(false);
//     setIsProjectDragOver(false);
//     setIsDocDragOver(false);

//     if (uploading) return;

//     const files = [...e.dataTransfer.files];
//     if (files.length === 0) return;

//     const droppedFile = files[0]; // Assuming one file dropped per zone for simplicity

//     if (type === 'project' && (droppedFile.name.endsWith('.zip') || droppedFile.type === 'application/zip')) {
//       setProjectFile(droppedFile);
//     } else if (
//       type === 'doc' &&
//       (droppedFile.name.endsWith('.txt') ||
//         droppedFile.name.endsWith('.md') ||
//         droppedFile.type === 'text/plain' ||
//         droppedFile.type === 'text/markdown')
//     ) {
//       setDocFile(droppedFile);
//     } else {
//       alert(`Invalid file type dropped for ${type} zone.`); // More stylish error handling needed
//     }
//   };

//   // Inline styles for the preview, mimicking your CSS variables
//   const getStyle = (variable, fallback) => `var(${variable}, ${fallback})`;

//   const styles = {
//     fileUploadContainer: {
//       margin: getStyle('--space-lg', '2.5rem') + ' auto',
//       maxWidth: '800px',
//       padding: getStyle('--space-lg', '2.5rem'),
//       background: getStyle('--color-bg', '#fff'),
//       borderRadius: getStyle('--radius-lg', '2rem'),
//       boxShadow: getStyle('--shadow-lg', '0 8px 32px rgba(0,0,0,0.15)'),
//       display: 'flex',
//       flexDirection: 'column',
//       gap: getStyle('--space-md', '2rem'),
//       alignItems: 'center',
//       position: 'relative',
//       overflow: 'hidden',
//       border: `1px solid ${getStyle('--color-primary-light', '#e8eaf6')}`,
//       transition: 'all 0.4s ease-in-out',
//     },
//     dropZoneArea: {
//         border: `3px dashed ${getStyle('--color-border', '#6c63ff')}`,
//         borderRadius: getStyle('--radius-md', '1rem'),
//         padding: getStyle('--space-md', '2rem'),
//         textAlign: 'center',
//         background: isDragging ? getStyle('--color-primary-light', '#e8eaf6') : '#fdfdfe',
//         transition: 'all 0.3s ease-in-out',
//         width: '100%',
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         gap: getStyle('--space-sm', '1rem'),
//         position: 'relative',
//     },
//     fileCardContainer: {
//       display: 'flex',
//       flexDirection: 'row', // Default
//       gap: getStyle('--space-md', '2rem'),
//       width: '100%',
//       justifyContent: 'center'
//     },
//     fileCard: (isHovering, isSelected) => ({
//       flex: '1',
//       minWidth: '280px',
//       background: isSelected ? getStyle('--color-primary-light', '#e8eaf6') : '#fbfcfe',
//       border: `2px solid ${isSelected ? getStyle('--color-success', '#4caf50') : isHovering ? getStyle('--color-primary', '#6c63ff') : getStyle('--color-primary-light', '#e8eaf6')}`,
//       borderRadius: getStyle('--radius-md', '1rem'),
//       padding: getStyle('--space-md', '2rem'),
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       boxShadow: isHovering || isSelected ? getStyle('--shadow-md', '0 4px 16px rgba(0,0,0,0.1)') : getStyle('--shadow-sm', '0 2px 8px rgba(0,0,0,0.08)'),
//       transform: isHovering ? 'translateY(-5px) scale(1.02)' : 'translateY(0) scale(1)',
//       position: 'relative',
//       overflow: 'hidden',
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       minHeight: '180px', // Ensure cards have a decent size
//     }),
//     fileCardText: (isSelected) => ({
//       marginTop: getStyle('--space-xs', '0.5rem'),
//       fontSize: getStyle('--font-size-base', '1rem'),
//       color: isSelected ? getStyle('--color-text', '#222') : getStyle('--color-text-light', '#444'),
//       fontWeight: '600',
//       textAlign: 'center',
//     }),
//     fileCardFilename: (isSelected) => ({
//       fontSize: getStyle('--font-size-sm', '0.95rem'),
//       color: isSelected ? getStyle('--color-primary', '#6c63ff') : getStyle('--color-text-light', '#444'),
//       marginTop: getStyle('--space-xs', '0.5rem'),
//       wordBreak: 'break-all',
//       textAlign: 'center',
//       fontWeight: isSelected ? '500' : '400',
//     }),
//     uploadButton: {
//       padding: getStyle('--space-sm', '1rem') + ' ' + getStyle('--space-lg', '2.5rem'),
//       background: getStyle('--color-primary', '#6c63ff'),
//       color: '#fff',
//       border: 'none',
//       borderRadius: getStyle('--radius-sm', '0.5rem'),
//       fontSize: getStyle('--font-size-lg', '1.5rem'),
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       boxShadow: isHoveringButton ? getStyle('--shadow-hover', '0 10px 40px rgba(108, 99, 255, 0.3)') : getStyle('--shadow-md', '0 4px 16px rgba(0,0,0,0.1)'),
//       fontWeight: '700',
//       width: '100%',
//       maxWidth: '500px', // Constrain button width
//       position: 'relative',
//       overflow: 'hidden',
//       minHeight: '60px',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       letterSpacing: '0.05em',
//       textTransform: 'uppercase',
//       transform: isHoveringButton ? 'translateY(-3px)' : 'translateY(0)',
//     },
//     buttonHover: {
//       background: '#554ee2',
//     },
//     buttonDisabled: {
//       background: '#cccccc',
//       cursor: 'not-allowed',
//       boxShadow: 'none',
//       transform: 'none',
//     },
//     uploadingAnimation: {
//         position: 'absolute',
//         top: 0,
//         left: 0,
//         height: '100%',
//         width: uploading ? '100%' : '0%',
//         background: `linear-gradient(90deg, ${getStyle('--color-secondary', '#74ebd5')} 0%, ${getStyle('--color-secondary-light', '#ACB6E5')} 100%)`,
//         transition: 'width 2.5s ease-out, opacity 0.5s ease', // Match mock upload time
//         zIndex: 1,
//         opacity: uploading ? 1 : 0,
//         borderRadius: getStyle('--radius-sm', '0.5rem'),
//     },
//     buttonText: {
//         position: 'relative',
//         zIndex: 2,
//         color: '#fff',
//         transition: 'color 0.3s ease',
//     },
//     visuallyHidden: {
//       position: 'absolute',
//       width: '1px',
//       height: '1px',
//       padding: 0,
//       margin: '-1px',
//       overflow: 'hidden',
//       clip: 'rect(0, 0, 0, 0)',
//       border: 0,
//     },
//     checkmarkStyle: {
//         position: 'absolute',
//         top: '1rem',
//         right: '1rem',
//         color: getStyle('--color-success', '#4caf50'),
//         filter: 'drop-shadow(0 0 5px rgba(76, 175, 80, 0.5))',
//         animation: 'checkmark-pop 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55)',
//     }
//   };

//   // Media query for smaller screens
//   useEffect(() => {
//     const handleResize = () => {
//       const isSmallScreen = window.innerWidth < 768;
//       // This logic is a bit flawed for inline styles as it won't update dynamically
//       // A CSS-in-JS solution or pure CSS media queries (as provided in styles.css) is better.
//       // For this preview, we'll just set the initial state.
//       // A more robust React way would be to store 'isSmallScreen' in state.
//     };
//     window.addEventListener('resize', handleResize);
//     handleResize(); // Set on initial render
//     return () => window.removeEventListener('resize', handleResize);
//   }, []); // Empty dependency array means this effect runs once on mount

//   // Combine button styles
//   const getButtonStyles = () => {
//     if (uploading || (!projectFile || !docFile)) {
//       return { ...styles.uploadButton, ...styles.buttonDisabled };
//     }
//     if (isHoveringButton) {
//       return { ...styles.uploadButton, ...styles.buttonHover };
//     }
//     return styles.uploadButton;
//   }
  
//   // Determine file card container direction based on window width
//   const fileCardContainerStyle = {
//     ...styles.fileCardContainer,
//     flexDirection: window.innerWidth < 768 ? 'column' : 'row',
//     gap: window.innerWidth < 768 ? getStyle('--space-sm', '1rem') : getStyle('--space-md', '2rem'),
//   };

//   return (
//     // We can't use the 'app' class here as this is just a component.
//     // The main 'app' styling should be on the parent container (e.g., in App.jsx)
//     // For this preview, I'll apply the 'file-upload-container' styles to the root div.
//     <div
//       className="file-upload-container"
//       style={styles.fileUploadContainer}
//       onDragOver={handleContainerDragOver}
//       onDragLeave={handleContainerDragLeave}
//       onDrop={handleContainerDragLeave} // Use leave logic to reset on drop
//     >
//       <h2 style={{ fontSize: getStyle('--font-size-xlg', '2.5rem'), color: getStyle('--color-primary', '#6c63ff'), margin: '0 0 0.5rem 0', textAlign: 'center' }}>
//         AI Code Review
//       </h2>
//       <p style={{ color: getStyle('--color-text-light', '#444'), fontSize: getStyle('--font-size-base', '1rem'), textAlign: 'center', maxWidth: '600px', margin: '0' }}>
//         Upload your project files and documentation to get instant AI-powered code analysis, suggestions, and optimized code snippets.
//       </p>

//       <div className="drop-zone-area" style={styles.dropZoneArea}>
//         <h3 style={{ color: getStyle('--color-primary', '#6c63ff'), fontSize: getStyle('--font-size-lg', '1.5rem'), margin: 0 }}>
//             Drag & Drop Your Files
//         </h3>
//         <p style={{ color: getStyle('--color-text-light', '#444'), fontSize: getStyle('--font-size-sm', '0.95rem'), margin: 0 }}>
//             Or click a card below to browse
//         </p>

//         <div style={fileCardContainerStyle}>
//           {/* Project File Card */}
//           <label
//             htmlFor="project-upload"
//             className="file-card"
//             ref={projectDropRef}
//             onDragOver={(e) => handleSpecificDragOver(e, 'project')}
//             onDragLeave={(e) => handleSpecificDragLeave(e, 'project')}
//             onDrop={(e) => handleSpecificDrop(e, 'project')}
//             style={styles.fileCard(isProjectDragOver, !!projectFile)}
//           >
//             <input
//               type="file"
//               accept=".zip"
//               onChange={onProjectFileChange}
//               disabled={uploading}
//               id="project-upload"
//               style={styles.visuallyHidden}
//             />
//             <ZipIcon />
//             <span style={styles.fileCardText(!!projectFile)}>
//               {projectFile
//                 ? projectFile.name
//                 : 'Project Source Code (.zip)'}
//             </span>
//             <span style={styles.fileCardFilename(!!projectFile)}>
//               {projectFile ? '(Click to change)' : 'Max 50MB'}
//             </span>
//             {projectFile && <CheckIcon style={styles.checkmarkStyle} />}
//           </label>

//           {/* Documentation File Card */}
//           <label
//             htmlFor="doc-upload"
//             className="file-card"
//             ref={docDropRef}
//             onDragOver={(e) => handleSpecificDragOver(e, 'doc')}
//             onDragLeave={(e) => handleSpecificDragLeave(e, 'doc')}
//             onDrop={(e) => handleSpecificDrop(e, 'doc')}
//             style={styles.fileCard(isDocDragOver, !!docFile)}
//           >
//             <input
//               type="file"
//               accept=".txt,.md"
//               onChange={onDocFileChange}
//               disabled={uploading}
//               id="doc-upload"
//               style={styles.visuallyHidden}
//             />
//             <DocIcon />
//             <span style={styles.fileCardText(!!docFile)}>
//               {docFile ? docFile.name : 'Documentation (.txt, .md)'}
//             </span>
//             <span style={styles.fileCardFilename(!!docFile)}>
//               {docFile ? '(Click to change)' : 'Max 10MB'}
//             </span>
//             {docFile && <CheckIcon style={styles.checkmarkStyle} />}
//           </label>
//         </div>
//       </div>
      
//       {/* Upload Button */}
//       <button
//         type="button"
//         className="btn"
//         disabled={uploading || !projectFile || !docFile}
//         onClick={onUpload}
//         style={getButtonStyles()}
//         onMouseEnter={() => setIsHoveringButton(true)}
//         onMouseLeave={() => setIsHoveringButton(false)}
//       >
//         <div className="uploading-animation" style={styles.uploadingAnimation}></div>
//         <span className="btn-text" style={styles.buttonText}>
//           {uploading ? 'Analyzing your project...' : 'Start AI Review'}
//         </span>
//       </button>

//       {/* Basic instructions or tips */}
//       <p style={{ fontSize: getStyle('--font-size-sm', '0.95rem'), color: getStyle('--color-text-light', '#444'), textAlign: 'center', marginTop: getStyle('--space-sm', '1rem'), marginBottom: 0 }}>
//         Powered by advanced AI models for accurate code assessment.
//       </p>
//     </div>
//   );
// }

// export default FileUpload;