// import React from "react";

// function ReviewReport({ code_review, test_results, uiux }) {
//   return (
//     <div className="review-report fade-in">
//       <h2>AI QA Results</h2>
//       <section>
//         <h3>Code Review</h3>
//         <ul>
//           {Object.entries(code_review.scores).map(([k, v]) => (
//             <li key={k}>{k}: {v}/10</li>
//           ))}
//         </ul>
//         <h4>Suggestions & Optimizations</h4>
//         <ul>
//           {Object.entries(code_review.suggestions).map(([k, v]) => (
//             <li key={k}>{k}: {v}</li>
//           ))}
//         </ul>
//       </section>
//       <section>
//         <h3>Automated Test Results</h3>
//         <p>Passed: {test_results.passed}/{test_results.total}</p>
//         {test_results.failed > 0 && (
//           <ul>
//             {test_results.failures.map((f, i) => (
//               <li key={i}>{f.test}: {f.reason}</li>
//             ))}
//           </ul>
//         )}
//       </section>
//       <section>
//         <h3>UI/UX Evaluation</h3>
//         <p>Score: {uiux.score}/10</p>
//         <ul>
//           {uiux.issues.map((v, i) => <li key={i}>{v}</li>)}
//         </ul>
//       </section>
//     </div>
//   );
// }

// export default ReviewReport;

// import React from "react";

// // Helper: Determine class based on score value
// const getScoreClass = (score) => {
//   if (score >= 7) return "code-review__score--high";
//   if (score <= 3) return "code-review__score--low";
//   return "";
// };

// // Helper: Calculates the stroke-dashoffset for SVG circle progress
// const getStrokeDashoffset = (score) => {
//   const circumference = 283; // 2 * PI * 45
//   return circumference - (circumference * score) / 10;
// };

// function ReviewReport({ code_review, test_results, uiux }) {
//   if (!code_review || !test_results || !uiux) return null;

//   return (
//     <div
//       className="review-report fade-in code-review"
//       role="region"
//       aria-label="AI QA Code Review Results"
//     >
//       <h2 className="code-review__title">AI QA Results</h2>

//       <section
//         aria-labelledby="code-review-heading"
//         className="code-review__section"
//       >
//         <h3 id="code-review-heading">Code Review</h3>
//         <div className="code-review__scores" role="list">
//           {Object.entries(code_review.scores).map(([key, val]) => (
//             <div
//               key={key}
//               role="listitem"
//               tabIndex="0"
//               className={`code-review__score ${getScoreClass(val)}`}
//               aria-label={`${key} score: ${val} out of 10`}
//               aria-live="polite"
//             >
//               <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
//                 <circle className="circle-bg" cx="50" cy="50" r="45" />
//                 <circle
//                   className="circle-progress"
//                   cx="50"
//                   cy="50"
//                   r="45"
//                   style={{ strokeDashoffset: getStrokeDashoffset(val) }}
//                 />
//                 <text
//                   x="50"
//                   y="55"
//                   textAnchor="middle"
//                   fontSize="32"
//                   fontWeight="900"
//                   fill="var(--color-primary)"
//                   className="code-review__score-number"
//                 >
//                   {val.toFixed(1)}
//                 </text>
//               </svg>
//               <div className="code-review__score-label">
//                 {key.replace(/_/g, " ")}
//               </div>
//               <div className="code-review__tooltip">{`Score for ${key}`}</div>
//             </div>
//           ))}
//         </div>
//         <div
//           className="code-review__suggestions"
//           aria-live="assertive"
//           aria-atomic="true"
//           tabIndex="0"
//         >
//           <h4>Suggestions & Optimizations</h4>
//           <ul>
//             {Object.entries(code_review.suggestions).map(([k, v]) => (
//               <li key={k}>
//                 <strong>{k}: </strong>
//                 {v}
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       <section
//         aria-labelledby="test-results-heading"
//         className="code-review__section"
//       >
//         <h3 id="test-results-heading">Automated Test Results</h3>
//         <p tabIndex="0">
//           Passed: {test_results.passed}/{test_results.total}
//         </p>
//         <ul>
//           {test_results.test_cases_listed.map((testCase, i) => {
//             // Check if this case is in the failures list
//             const failObj = test_results.failures.find(
//               (f) => f.test === testCase
//             );
//             return (
//               <li
//                 key={i}
//                 tabIndex="0"
//                 style={{ color: failObj ? "red" : "green" }}
//               >
//                 {testCase}: {failObj ? failObj.reason : "✅ Implemented"}
//               </li>
//             );
//           })}
//         </ul>
//         {test_results.tips && (
//           <p aria-live="assertive" tabIndex="0" style={{ fontStyle: "italic" }}>
//             Suggestion: {test_results.tips}
//           </p>
//         )}
//       </section>

//       <section
//         aria-labelledby="uiux-eval-heading"
//         className="code-review__section"
//       >
//         <h3 id="uiux-eval-heading">UI/UX Evaluation</h3>
//         <p tabIndex="0">Score: {uiux.score}/10</p>
//         <ul>
//           {uiux.issues.map((v, i) => (
//             <li key={i} tabIndex="0">
//               {v}
//             </li>
//           ))}
//         </ul>
//       </section>
//     </div>
//   );
// }

// export default ReviewReport;






import React, { useState, useMemo } from "react";

// --- NEW SVG Icons ---
// Added these for a more visual, "dashboard" feel

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
);

const TestIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

const UiIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
);

const LightbulbIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M12 2a7 7 0 0 0-7 7c0 3 2 5 2 7v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2c0-2 2-4 2-7a7 7 0 0 0-7-7z"></path></svg>
);

const WarningIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
);

const SparklesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path><path d="M18 13a6 6 0 0 0-9-9 9 9 0 1 0 9 9Z"></path><path d="m22 2-2.5 2.5"></path><path d="m14 6 2-2"></path><path d="m2 22 2.5-2.5"></path><path d="m10 18-2 2"></path></svg>
);

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);

// --- Reusable Components ---

// Helper: Determine class based on score value
const getScoreClass = (score, thresholdHigh = 7, thresholdLow = 3) => {
  if (score >= thresholdHigh) return "code-review__score--high";
  if (score <= thresholdLow) return "code-review__score--low";
  return "";
};

// Helper: Calculates the stroke-dashoffset for SVG circle progress
const getStrokeDashoffset = (score, max = 10) => {
  const circumference = 283; // 2 * PI * 45
  return circumference - (circumference * score) / max;
};

/**
 * A reusable radial progress bar component.
 */
function RadialProgress({ score, max = 10, label, size = 'small' }) {
  const scoreClass = getScoreClass(score, max * 0.7, max * 0.3);
  const strokeDashoffset = getStrokeDashoffset(score, max);
  const isLarge = size === 'large';
  const radius = isLarge ? 55 : 45;
  const circumference = 2 * Math.PI * radius;
  const svgSize = isLarge ? 140 : 100;
  const textSize = isLarge ? 38 : 32;

  // Use the new CSS variables defined in the <style> tag below
  const scoreColor = scoreClass === 'code-review__score--high' ? 'var(--color-success)' :
                     scoreClass === 'code-review__score--low' ? 'var(--color-error)' :
                     'var(--color-primary)';

  return (
    <div
      className={`code-review__score`} // Removed scoreClass from here
      tabIndex="0"
      role="listitem"
      aria-label={`${label} score: ${score.toFixed(1)} out of ${max}`}
    >
      <svg viewBox="0 0 120 120" width={svgSize} height={svgSize} aria-hidden="true" focusable="false">
        <circle className="circle-bg" cx="60" cy="60" r={radius} style={{ stroke: 'var(--color-primary-light)' }}/>
        <circle
          className="circle-progress"
          cx="60"
          cy="60"
          r={radius}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: circumference - (circumference * score) / max,
            stroke: scoreColor // Apply dynamic color
          }}
        />
        <text
          x="60"
          y={isLarge ? 68 : 64} // Adjust vertical alignment
          textAnchor="middle"
          fontSize={textSize}
          fontWeight="900"
          fill={scoreColor} // Apply dynamic color
          className="code-review__score-number"
        >
          {max === 100 ? `${score.toFixed(0)}%` : score.toFixed(1)}
        </text>
      </svg>
      <div className="code-review__score-label" style={{ color: 'var(--color-text-light)' }}>
        {label.replace(/_/g, " ")}
      </div>
      <div className="code-review__tooltip">{`Score for ${label}`}</div>
    </div>
  );
}

/**
 * A reusable card for displaying suggestions, issues, etc.
 */
function InfoCard({ icon, title, content }) {
  return (
    <div className="info-card" tabIndex="0">
      <div className="info-card__icon">{icon}</div>
      <div className="info-card__content">
        <strong>{title}</strong>
        <p>{content}</p>
      </div>
    </div>
  );
}

/**
 * A modal for displaying the optimized code.
 */
function CodeModal({ show, onClose, code }) {
  if (!show) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <CloseIcon />
        </button>
        <h3>AI Optimizations</h3>
        <pre className="code-review__optimized">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}

// --- Main Report Component ---

function ReviewReport({ code_review, test_results, uiux, onReset }) {
  const [activeTab, setActiveTab] = useState("code");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // --- Memoized Calculations ---

  const overallScore = useMemo(() => {
    if (!code_review || !uiux) return 0;
    const scores = Object.values(code_review.scores);
    const total = scores.reduce((acc, s) => acc + s, uiux.score);
    return total / (scores.length + 1);
  }, [code_review, uiux]);

  const testPassRate = useMemo(() => {
    if (!test_results || !test_results.total) return 0;
    return (test_results.passed / test_results.total) * 100;
  }, [test_results]);
  
  // Get score class for the main header
  const overallScoreClass = getScoreClass(overallScore, 7, 3);


  if (!code_review || !test_results || !uiux) return null;

  // --- Robust Suggestion Rendering ---
  // Handles both array of strings and object of key/value pairs

  const renderSuggestions = (suggestions) => {
    if (Array.isArray(suggestions)) {
      return suggestions.map((item, index) => (
        <InfoCard
          key={index}
          icon={<LightbulbIcon />}
          title={`Suggestion #${index + 1}`}
          content={item}
        />
      ));
    }
    // Original logic for object-based suggestions
    return Object.entries(suggestions).map(([key, val]) => (
      <InfoCard
        key={key}
        icon={<LightbulbIcon />}
        title={key.replace(/_/g, " ")}
        content={val}
      />
    ));
  };

  return (
    <>
      {/* This style tag contains the *new* professional CSS.
        It overrides the playful purple/aqua from your 'styles.css' file.
      */}
      <style>
        {`
          :root {
            /* New Professional Color Palette */
            --color-primary: #0d47a1; /* Deep, professional blue */
            --color-primary-light: #e3f2fd; /* Very light blue */
            --color-secondary: #00796b; /* Professional teal */
            --color-success: #2e7d32; /* Darker green */
            --color-error: #c62828; /* Darker red */
            --color-text: #212121; /* Dark charcoal */
            --color-text-light: #5f6368; /* Google secondary text */
            --color-border: #e0e0e0; /* Light border color */
            
            /* Tighter Radii */
            --radius-lg: 1rem;
            --radius-md: 0.5rem;
            --radius-sm: 0.25rem;

            /* Tighter Spacing */
            --space-lg: 2rem;
            --space-md: 1.5rem;
            --space-sm: 1rem;
            --space-xs: 0.5rem;
            
            /* Softer Shadows */
            --shadow-sm: 0 1px 3px rgba(0,0,0,0.08);
            --shadow-md: 0 3px 6px rgba(0,0,0,0.1);
          }

          /* Main Wrapper - Fills parent, less padding */
          .review-report-wrapper {
            animation: fade-in 0.8s ease forwards;
            width: 100%; /* Fill the .app container */
            margin-top: 0;
            border-radius: var(--radius-md); /* Use smaller radius */
            box-shadow: none; /* Removed shadow */
            background: #ffffff; /* Clean white */
            padding: var(--space-md); /* Reduced padding */
            position: relative;
            overflow: hidden;
            border: 1px solid var(--color-border);
          }

          .report-header {
            text-align: center;
            margin-bottom: var(--space-md);
            border-bottom: 1px solid var(--color-border);
            padding-bottom: var(--space-md);
          }
          
          /* New Overall Score Header */
          .overall-score-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            margin-bottom: var(--space-sm);
          }
          .overall-score-label {
            font-size: var(--font-size-base);
            color: var(--color-text-light);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            margin-bottom: var(--space-xs);
          }
          .overall-score-value {
            font-size: 3.5rem;
            font-weight: 700;
            color: var(--color-primary);
            line-height: 1;
          }
          .overall-score-value.code-review__score--high {
            color: var(--color-success);
          }
          .overall-score-value.code-review__score--low {
            color: var(--color-error);
          }
          .overall-score-max {
            font-size: 1.5rem;
            font-weight: 400;
            color: var(--color-text-light);
            margin-left: 0.25rem;
          }


          /* Sharper, tighter tabs */
          .tab-nav {
            display: flex;
            justify-content: center;
            margin-bottom: var(--space-md);
            border-radius: var(--radius-md);
            background: #f1f3f4; /* Neutral background */
            padding: 0.25rem;
          }

          .tab-button {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: transparent;
            border: none;
            padding: 0.5rem 1rem; /* Tighter padding */
            font-size: 0.95rem; /* Slightly smaller font */
            font-weight: 600;
            color: var(--color-text-light);
            cursor: pointer;
            border-radius: var(--radius-sm); /* Sharper radius */
            transition: all 0.2s ease;
          }

          .tab-button:hover {
            background: rgba(0,0,0, 0.05);
            color: var(--color-text);
          }

          .tab-button--active {
            background: #fff;
            color: var(--color-primary);
            box-shadow: var(--shadow-sm);
          }
          
          .tab-button svg {
            stroke: currentColor;
          }

          /* Tighter Content */
          .tab-content {
            animation: fade-in 0.5s ease forwards;
            padding-top: var(--space-sm);
          }
          
          .tab-content h3 {
             font-size: 1.5rem; /* Smaller */
             color: var(--color-primary);
             margin-bottom: var(--space-sm); /* Tighter */
             border-bottom: 1px solid var(--color-border);
             padding-bottom: var(--space-xs);
          }
          
          .info-card-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); /* Tighter min */
            gap: var(--space-sm); /* Tighter gap */
          }
          
          /* Cleaner Info Cards (Borders, no shadow) */
          .info-card {
            background: #fff;
            border-radius: var(--radius-md);
            padding: var(--space-sm); /* Tighter padding */
            display: flex;
            gap: var(--space-sm);
            align-items: flex-start;
            border: 1px solid var(--color-border);
            box-shadow: none; /* Removed shadow */
            transition: all 0.2s ease;
          }
          
          .info-card:hover {
             transform: none; /* No lift */
             box-shadow: none;
             border-color: var(--color-primary); /* Highlight border */
             background: #fdfdfd;
          }

          .info-card__icon {
            flex-shrink: 0;
            width: 36px; /* Smaller */
            height: 36px; /* Smaller */
            display: grid;
            place-items: center;
            border-radius: 50%;
            background: var(--color-primary-light);
            color: var(--color-primary);
          }

          .info-card__icon svg {
            stroke-width: 2;
          }
          
          .info-card__content strong {
            display: block;
            margin-bottom: 0.25rem;
            color: var(--color-text);
            text-transform: capitalize;
            font-size: 0.95rem;
          }
          .info-card__content p {
            margin: 0;
            color: var(--color-text-light);
            font-size: 0.9rem; /* Smaller */
            line-height: 1.5;
          }

          /* Override original code review score styles */
          .code-review__scores {
             margin-bottom: var(--space-md); /* Tighter */
          }
          .code-review__score {
            background: #fff; /* Clean background */
            border-radius: var(--radius-md);
            padding: var(--space-sm); /* Tighter */
            box-shadow: none;
            border: 1px solid var(--color-border);
          }
          .code-review__score:hover {
            transform: none;
            box-shadow: none;
            border-color: var(--color-primary);
          }
          .code-review__score-label {
            font-size: 0.9rem; /* Smaller */
            color: var(--color-text-light);
          }
          
          .optimization-section {
            text-align: center;
            padding: var(--space-md);
            background: var(--color-primary-light);
            border-radius: var(--radius-md);
          }
          
          .btn-optimize {
            background: var(--color-primary);
            color: #fff;
            font-weight: 600;
            font-size: 0.95rem; /* Smaller */
            padding: 0.6rem 1.25rem; /* Tighter */
            border: none;
            border-radius: var(--radius-sm);
            cursor: pointer;
            transition: all 0.2s ease;
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: var(--shadow-sm);
          }
          
          .btn-optimize:hover {
            background: #0b3d91; /* Darker blue */
            box-shadow: var(--shadow-md);
            transform: translateY(-2px);
          }

          .modal-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.6);
            display: grid;
            place-items: center;
            z-index: 1000;
            animation: fade-in 0.3s ease;
          }

          .modal-content {
            background: #fff;
            padding: var(--space-md);
            border-radius: var(--radius-md);
            width: 90%;
            max-width: 800px;
            max-height: 80vh;
            overflow-y: auto;
            position: relative;
            box-shadow: var(--shadow-lg);
            animation: slide-up 0.4s ease-out;
          }
          
          .modal-content h3 {
             font-size: 1.5rem;
             color: var(--color-primary);
             margin-top: 0;
          }

          .modal-close {
            position: absolute;
            top: var(--space-sm);
            right: var(--space-sm);
            background: transparent;
            border: none;
            cursor: pointer;
            color: var(--color-text-light);
            padding: 0.5rem;
            border-radius: 50%;
            transition: all 0.2s ease;
          }
          .modal-close:hover {
            background: var(--color-primary-light);
            color: var(--color-primary);
          }
          
          .code-review__optimized {
             background: #263238; /* Darker, more professional editor */
             color: #eef;
             padding: var(--space-md);
             border-radius: var(--radius-sm);
             overflow-x: auto;
             max-height: 50vh;
             font-size: 0.9rem;
          }
          
          .test-summary-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
            gap: var(--space-sm);
            align-items: center;
            margin-bottom: var(--space-md);
          }
          
          .stat-card {
             background: #fff;
             border-radius: var(--radius-md);
             padding: var(--space-sm);
             text-align: center;
             box-shadow: none;
             border: 1px solid var(--color-border);
          }

          .stat-card-value {
             font-size: 2.5rem; /* Smaller */
             font-weight: 700;
             color: var(--color-primary);
             line-height: 1.1;
          }
          .stat-card-label {
             font-size: 0.9rem; /* Smaller */
             color: var(--color-text-light);
             font-weight: 600;
             text-transform: uppercase;
             letter-spacing: 0.05em;
          }
          
          .stat-card-value--fail {
             color: var(--color-error);
          }
          .stat-card-value--pass {
             color: var(--color-success);
          }
          
          .failures-list {
            margin-bottom: var(--space-md);
          }

          .reset-button-container {
            text-align: center;
            margin-top: var(--space-md);
            padding-top: var(--space-md);
            border-top: 1px solid var(--color-border);
          }
          
          /* Override for the reset button */
          .btn-reset {
            background: #fff;
            color: var(--color-text-light);
            border: 1px solid #ccc;
            font-size: 0.95rem;
            padding: 0.6rem 1.25rem;
            font-weight: 600;
            box-shadow: var(--shadow-sm);
          }
          .btn-reset:hover {
            background: #f8f8f8;
            border-color: #aaa;
            color: var(--color-text);
          }


          @media (max-width: 768px) {
            .tab-nav {
              flex-wrap: wrap;
            }
            .tab-button {
              flex-grow: 1;
              font-size: 0.9rem;
              padding: 0.75rem 0.5rem;
            }
            .code-review__scores {
              grid-template-columns: 1fr 1fr;
            }
            .test-summary-grid {
              grid-template-columns: 1fr 1fr;
            }
            .stat-card-value {
              font-size: 2rem;
            }
          }
        `}
      </style>

      {/* --- Main Report JSX --- */}
      <div
        className="review-report-wrapper" // Use new wrapper
        role="region"
        aria-label="AI QA Code Review Results"
      >
        <div className="report-header">
          {/* New Header Design */}
          <div className="overall-score-container">
            <span className="overall-score-label">Overall Grade</span>
            <span className={`overall-score-value ${overallScoreClass}`}>
              {overallScore.toFixed(1)}
              <span className="overall-score-max">/ 10</span>
            </span>
          </div>
          <h2 className="code-review__title" style={{fontSize: '1.75rem', color: 'var(--color-text)', marginTop: '0.5rem'}}>AI QA Results</h2>
        </div>

        <nav className="tab-nav" role="tablist">
          <button
            className={`tab-button ${activeTab === "code" ? "tab-button--active" : ""}`}
            onClick={() => setActiveTab("code")}
            role="tab"
            aria-selected={activeTab === "code"}
          >
            <CodeIcon /> Code Review
          </button>
          <button
            className={`tab-button ${activeTab === "test" ? "tab-button--active" : ""}`}
            onClick={() => setActiveTab("test")}
            role="tab"
            aria-selected={activeTab === "test"}
          >
            <TestIcon /> Test Results
          </button>
          <button
            className={`tab-button ${activeTab === "uiux" ? "tab-button--active" : ""}`}
            onClick={() => setActiveTab("uiux")}
            role="tab"
            aria-selected={activeTab === "uiux"}
          >
            <UiIcon /> UI/UX Eval
          </button>
        </nav>

        <main>
          {/* --- Code Review Tab --- */}
          {activeTab === "code" && (
            <div className="tab-content" role="tabpanel">
              <h3>Code Quality Scores</h3>
              <div className="code-review__scores" role="list">
                {Object.entries(code_review.scores).map(([key, val]) => (
                  <RadialProgress 
                    key={key} 
                    score={val} 
                    max={10} 
                    label={key} 
                  />
                ))}
              </div>

              <h3>AI Suggestions</h3>
              <div className="info-card-grid">
                {renderSuggestions(code_review.suggestions)}
              </div>
              
              {code_review.optimizedCode && (
                <div className="optimization-section" style={{marginTop: 'var(--space-md)'}}>
                  <h3 style={{border: 'none', marginBottom: 'var(--space-xs)'}}>Optimized Code Available</h3>
                  <p style={{color: 'var(--color-text-light)', fontSize: 'var(--font-size-sm)', marginTop: 0}}>
                    Our AI has generated optimized versions of your code.
                  </p>
                  <button className="btn-optimize" onClick={() => setIsModalOpen(true)}>
                    <SparklesIcon /> View AI Optimizations
                  </button>
                </div>
              )}
            </div>
          )}

          {/* --- Test Results Tab --- */}
          {activeTab === "test" && (
            <div className="tab-content" role="tabpanel">
              <h3>Test Summary</h3>
              <div className="test-summary-grid">
                <RadialProgress 
                  score={testPassRate} 
                  max={100} 
                  label="Pass Rate"
                  size="large"
                />
                <div className="stat-card">
                  <div className="stat-card-value stat-card-value--pass">{test_results.passed}</div>
                  <div className="stat-card-label">Passed</div>
                </div>
                <div className="stat-card">
                  <div className="stat-card-value stat-card-value--fail">{test_results.failures.length}</div>
                  <div className="stat-card-label">Failed</div>
                </div>
                <div className="stat-card">
                  <div className="stat-card-value" style={{color: 'var(--color-text)'}}>{test_results.total}</div>
                  <div className="stat-card-label">Total Tests</div>
                </div>
              </div>

              <h3>Failed Tests</h3>
              <div className="info-card-grid failures-list">
                {test_results.failures.length > 0 ? (
                  test_results.failures.map((fail, i) => (
                    <InfoCard
                      key={i}
                      icon={<WarningIcon />}
                      title={fail.test}
                      content={fail.reason}
                    />
                  ))
                ) : (
                  <p style={{color: 'var(--color-text-light)', fontStyle: 'italic'}}>All tests passed successfully! 🎉</p>
                )}
              </div>

              {test_results.tips && (
                 <>
                   <h3>Testing Suggestions</h3>
                   <InfoCard
                      icon={<LightbulbIcon />}
                      title="Pro Tip"
                      content={test_results.tips}
                    />
                 </>
              )}
            </div>
          )}

          {/* --- UI/UX Tab --- */}
          {activeTab === "uiux" && (
            <div className="tab-content" role="tabpanel">
              <h3>UI/UX Score</h3>
              <div style={{display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-md)'}}>
                <RadialProgress 
                  score={uiux.score} 
                  max={10} 
                  label="Overall Score"
                  size="large"
                />
              </div>

              <h3>Identified Issues</h3>
              <div className="info-card-grid">
                {uiux.issues.map((issue, i) => (
                  <InfoCard
                    key={i}
                    icon={<WarningIcon />}
                    title={`Issue #${i + 1}`}
                    content={issue}
                  />
                ))}
              </div>
            </div>
          )}
        </main>
        
        <div className="reset-button-container">
           <button 
             className="btn btn-reset" 
             onClick={() => onReset(null)}
           >
             Review Another Project
           </button>
        </div>

      </div>

      <CodeModal
        show={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        code={code_review.optimizedCode}
      />
    </>
  );
}

export default ReviewReport;