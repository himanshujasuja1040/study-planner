import React, { useEffect, useState } from 'react';
import useSchedulerStore from '../store/schedulerStore';

// --- SVG Icon Components ---
const DnaIcon = () => (
  <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-2a2 2 0 012-2h1.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2v.5a2.5 2.5 0 002.5 2.5h1.065M16 20.065V18.5A2.5 2.5 0 0013.5 16h-.5a2 2 0 01-2-2v-.5a2.5 2.5 0 00-2.5-2.5H6.03M12 12l.01.01" />
  </svg>
);

const FlaskIcon = () => (
  <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 21h6m-3-3v3M4 11a8 8 0 1116 0v1a2 2 0 01-2 2H6a2 2 0 01-2-2v-1zM8 4h8" />
  </svg>
);

const AtomIcon = () => (
  <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 0c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const CalculatorIcon = () => (
  <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

const DownloadIcon = () => (
  <svg className="w-5 h-5 mr-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

// Smaller versions for day cards
const DnaIconSmall = () => (
  <svg className="w-5 h-5 mr-2 inline-block text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 002-2v-2a2 2 0 012-2h1.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2v.5a2.5 2.5 0 002.5 2.5h1.065M16 20.065V18.5A2.5 2.5 0 0013.5 16h-.5a2 2 0 01-2-2v-.5a2.5 2.5 0 00-2.5-2.5H6.03M12 12l.01.01" />
  </svg>
);

const AtomIconSmall = () => (
  <svg className="w-5 h-5 mr-2 inline-block text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 0c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" />
  </svg>
);

const FlaskIconSmall = () => (
  <svg className="w-5 h-5 mr-2 inline-block text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 21h6m-3-3v3M4 11a8 8 0 1116 0v1a2 2 0 01-2 2H6a2 2 0 01-2-2v-1zM8 4h8" />
  </svg>
);

const CalculatorIconSmall = () => (
  <svg className="w-5 h-5 mr-2 inline-block text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

// Auto-expanding textarea component
const AutoExpandTextarea = ({ value, onChange, placeholder, minRows = 2, maxRows = 8, className = "" }) => {
  const textareaRef = React.useRef(null);
  
  React.useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      
      const lineHeight = parseInt(window.getComputedStyle(textarea).lineHeight);
      const padding = parseInt(window.getComputedStyle(textarea).paddingTop) * 2;
      const minHeight = lineHeight * minRows + padding;
      const maxHeight = lineHeight * maxRows + padding;
      
      const scrollHeight = textarea.scrollHeight;
      const newHeight = Math.max(minHeight, Math.min(maxHeight, scrollHeight));
      textarea.style.height = newHeight + 'px';
    }
  }, [value, minRows, maxRows]);
  
  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`resize-none overflow-hidden transition-all duration-200 ${className}`}
      style={{ minHeight: `${minRows * 1.5}rem` }}
    />
  );
};

// PDF Generation Function - Mobile Optimized Single Page for Weekly
const generateWeeklyPDF = (plannerData, config, examType, weekOf) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getWeekDateRange = (startDate) => {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return `${formatDate(start)} - ${formatDate(end)}`;
  };

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.fullName} - Week of ${formatDate(weekOf)}</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            font-size: 10px;
            line-height: 1.2;
            color: #333;
            background: white;
            padding: 8px;
            max-width: 100vw;
            overflow-x: hidden;
        }
        
        .container {
            max-width: 900px;
            margin: 0 auto;
        }
        
        .header {
            text-align: center;
            padding: 8px;
            background: linear-gradient(135deg, ${examType === 'NEET' ? '#16a085, #f39c12' : '#3498db, #9b59b6'});
            color: white;
            border-radius: 6px;
            margin-bottom: 10px;
        }
        
        .title {
            font-size: 16px;
            font-weight: bold;
            margin-bottom: 2px;
        }
        
        .week-range {
            font-size: 12px;
            opacity: 0.9;
        }
        
        .days-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 8px;
            margin-bottom: 12px;
        }
        
        .day-card {
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 6px;
            padding: 8px;
        }
        
        .day-title {
            font-size: 11px;
            font-weight: bold;
            color: ${examType === 'NEET' ? '#16a085' : '#3498db'};
            text-align: center;
            margin-bottom: 6px;
            padding-bottom: 3px;
            border-bottom: 1px solid #dee2e6;
        }
        
        .subject-section {
            margin-bottom: 6px;
        }
        
        .subject-title {
            font-size: 9px;
            font-weight: bold;
            color: #555;
            margin-bottom: 2px;
            display: flex;
            align-items: center;
        }
        
        .subject-content {
            font-size: 8px;
            background: white;
            padding: 4px;
            border-radius: 3px;
            border-left: 2px solid ${examType === 'NEET' ? '#16a085' : '#3498db'};
            margin-bottom: 3px;
            word-wrap: break-word;
        }
        
        .practice-section {
            background: white;
            padding: 4px;
            border-radius: 3px;
            border: 1px solid #dee2e6;
        }
        
        .practice-stats {
            display: flex;
            justify-content: space-between;
            font-size: 8px;
        }
        
        .stat {
            text-align: center;
            flex: 1;
        }
        
        .stat-value {
            font-weight: bold;
            color: ${examType === 'NEET' ? '#16a085' : '#3498db'};
            font-size: 10px;
        }
        
        .review-section {
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 6px;
            padding: 10px;
            margin-top: 12px;
        }
        
        .review-title {
            font-size: 12px;
            font-weight: bold;
            color: ${examType === 'NEET' ? '#16a085' : '#3498db'};
            margin-bottom: 8px;
            text-align: center;
        }
        
        .review-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 8px;
        }
        
        .review-item {
            background: white;
            padding: 6px;
            border-radius: 4px;
            border-left: 3px solid ${examType === 'NEET' ? '#16a085' : '#3498db'};
        }
        
        .review-item-title {
            font-size: 9px;
            font-weight: bold;
            margin-bottom: 4px;
            color: #555;
        }
        
        .review-content {
            font-size: 8px;
            line-height: 1.3;
            word-wrap: break-word;
        }
        
        .footer {
            text-align: center;
            font-size: 7px;
            color: #666;
            margin-top: 10px;
            padding-top: 6px;
            border-top: 1px solid #dee2e6;
        }
        
        .icon {
            width: 12px;
            height: 12px;
            margin-right: 3px;
            display: inline-block;
        }
        
        /* Mobile Responsive */
        @media (max-width: 768px) {
            body {
                font-size: 9px;
                padding: 4px;
            }
            
            .days-grid {
                grid-template-columns: 1fr;
                gap: 6px;
            }
            
            .review-grid {
                grid-template-columns: 1fr;
                gap: 6px;
            }
            
            .title {
                font-size: 14px;
            }
        }
        
        /* Print Styles */
        @media print {
            body {
                font-size: 8px;
                padding: 4px;
            }
            
            .days-grid {
                grid-template-columns: repeat(4, 1fr);
                gap: 4px;
            }
            
            .review-grid {
                grid-template-columns: 1fr 1fr 1fr;
                gap: 6px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 class="title">${config.fullName}</h1>
            <p class="week-range">Week of ${getWeekDateRange(weekOf)}</p>
        </div>

        <div class="days-grid">
            ${['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(day => {
                const dayData = plannerData.weeklyData?.[day] || { targets: {}, practice: { attempted: '', accuracy: '' } };
                
                return `
                    <div class="day-card">
                        <div class="day-title">${day}</div>
                        
                        ${Object.keys(config.subjects).map(subject => `
                            <div class="subject-section">
                                <div class="subject-title">
                                    <span class="icon">📚</span>
                                    ${config.subjects[subject]}
                                </div>
                                <div class="subject-content">
                                    ${dayData.targets[subject] || 'No target set'}
                                </div>
                            </div>
                        `).join('')}
                        
                        <div class="subject-section">
                            <div class="subject-title">
                                <span class="icon">✍️</span>
                                ${config.practiceLabel}
                            </div>
                            <div class="practice-section">
                                <div class="practice-stats">
                                    <div class="stat">
                                        <div class="stat-value">${dayData.practice.attempted || 0}</div>
                                        <div>Attempted</div>
                                    </div>
                                    <div class="stat">
                                        <div class="stat-value">${dayData.practice.accuracy || 0}%</div>
                                        <div>Accuracy</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>

        <div class="review-section">
            <div class="review-title">📋 Weekly Review & Planning</div>
            <div class="review-grid">
                <div class="review-item">
                    <div class="review-item-title">✅ Key Achievements</div>
                    <div class="review-content">
                        ${plannerData.weeklyReview?.achievements || 'No achievements recorded yet.'}
                    </div>
                </div>
                <div class="review-item">
                    <div class="review-item-title">📈 Areas for Improvement</div>
                    <div class="review-content">
                        ${plannerData.weeklyReview?.improvements || 'No improvements identified yet.'}
                    </div>
                </div>
                <div class="review-item">
                    <div class="review-item-title">🎯 Next Week Goals</div>
                    <div class="review-content">
                        ${plannerData.weeklyReview?.nextWeekGoals || 'No goals set for next week yet.'}
                    </div>
                </div>
            </div>
        </div>

        <div class="footer">
            Generated: ${new Date().toLocaleString()} | ${config.name} Weekly Planner
        </div>
    </div>
</body>
</html>`;

  // Create and download the file
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${config.name}_Weekly_Planner_${weekOf}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  
  alert('📱 Mobile-friendly weekly planner downloaded! Open the HTML file to view/print your planner.');
};

// Exam configuration
const examConfig = {
  NEET: {
    name: 'NEET',
    fullName: 'NEET Aspirant\'s Weekly Planner',
    subjects: {
      physics: 'Physics',
      chemistry: 'Chemistry',
      biology: 'Biology',
    },
    subjectIcons: {
      physics: <AtomIcon />,
      chemistry: <FlaskIcon />,
      biology: <DnaIcon />,
    },
    smallSubjectIcons: {
      physics: <AtomIconSmall />,
      chemistry: <FlaskIconSmall />,
      biology: <DnaIconSmall />,
    },
    placeholders: {
      physics: 'Physics Target (e.g., Thermodynamics)',
      chemistry: 'Chemistry Target (e.g., Chemical Bonding)',
      biology: 'Biology Target (e.g., Human Physiology)',
    },
    gradientColors: 'from-green-600 to-orange-500',
    practiceLabel: 'MCQ Practice',
  },
  JEE: {
    name: 'JEE',
    fullName: 'JEE Aspirant\'s Weekly Planner',
    subjects: {
      physics: 'Physics',
      chemistry: 'Chemistry',
      mathematics: 'Mathematics',
    },
    subjectIcons: {
      physics: <AtomIcon />,
      chemistry: <FlaskIcon />,
      mathematics: <CalculatorIcon />,
    },
    smallSubjectIcons: {
      physics: <AtomIconSmall />,
      chemistry: <FlaskIconSmall />,
      mathematics: <CalculatorIconSmall />,
    },
    placeholders: {
      physics: 'Physics Target (e.g., Mechanics)',
      chemistry: 'Chemistry Target (e.g., Organic Reactions)',
      mathematics: 'Mathematics Target (e.g., Calculus)',
    },
    gradientColors: 'from-blue-600 to-purple-500',
    practiceLabel: 'Problem Practice',
  },
};

// Exam Selector Component
const ExamSelector = React.memo(({ currentExam, onExamChange, gradientColors }) => (
  <div className="flex bg-white rounded-lg border-2 overflow-hidden">
    {Object.keys(examConfig).map((exam) => (
      <button
        key={exam}
        onClick={() => onExamChange(exam)}
        className={`px-6 py-2 font-semibold transition-all ${
          currentExam === exam
            ? `bg-gradient-to-r ${gradientColors} text-white`
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
      >
        {exam}
      </button>
    ))}
  </div>
));

// Enhanced Day Section Component with Expandable Inputs
const DaySection = React.memo(({ day, data, handleDataChange, config }) => (
  <div className="bg-white border border-gray-200 rounded-lg shadow-md p-4 space-y-4 hover:shadow-lg transition-shadow">
    <h3 className="font-bold text-center text-xl text-green-700 pb-2 border-b">{day}</h3>

    {/* Subject Targets */}
    {Object.keys(config.subjects).map((subject) => (
      <div key={subject}>
        <h4 className="font-semibold text-sm flex items-center mb-2">
          {config.smallSubjectIcons[subject]}
          {config.subjects[subject]} Target
        </h4>
        <AutoExpandTextarea
          value={data.targets[subject] || ''}
          onChange={(e) => handleDataChange(day, 'targets', subject, e.target.value)}
          placeholder={config.placeholders[subject] || 'Chapter/Topic'}
          minRows={2}
          maxRows={5}
          className="w-full border-2 border-gray-200 rounded-md p-2 focus:border-blue-400 transition-colors text-sm"
        />
      </div>
    ))}

    {/* Practice Section */}
    <div>
      <h4 className="font-semibold text-sm mb-2">{config.practiceLabel}</h4>
      <div className="flex space-x-3">
        <div className="flex-1">
          <input
            type="number"
            value={data.practice.attempted || ''}
            onChange={(e) => handleDataChange(day, 'practice', 'attempted', e.target.value)}
            className="w-full text-sm border-2 border-gray-200 rounded-md p-2 focus:border-blue-400 transition-colors"
            placeholder="Attempted"
          />
        </div>
        <div className="flex-1">
          <input
            type="number"
            value={data.practice.accuracy || ''}
            onChange={(e) => handleDataChange(day, 'practice', 'accuracy', e.target.value)}
            className="w-full text-sm border-2 border-gray-200 rounded-md p-2 focus:border-blue-400 transition-colors"
            placeholder="Accuracy %"
          />
        </div>
      </div>
    </div>
  </div>
));

// Main WeeklyPlanner component
const WeeklyPlanner = () => {
  const [examType, setExamType] = useState('NEET');
  const config = examConfig[examType];

  // --- ZUSTAND STORE ---
  const weeklyPlanners = useSchedulerStore((state) => state.weeklyPlanners);
  const setActiveExamType = useSchedulerStore((state) => state.setActiveExamType);
  const updateWeeklyPlanner = useSchedulerStore((state) => state.updateWeeklyPlanner);
  const updateWeeklyData = useSchedulerStore((state) => state.updateWeeklyData);
  const updateWeeklyReview = useSchedulerStore((state) => state.updateWeeklyReview);
  const initializeWeeklyPlanner = useSchedulerStore((state) => state.initializeWeeklyPlanner);

  // Get current planner data safely
  const currentPlanner = weeklyPlanners?.[examType];
  const needsInitialization = !currentPlanner?.weeklyData;

  // --- EFFECTS ---
  useEffect(() => {
    setActiveExamType(examType);
  }, [examType, setActiveExamType]);

  useEffect(() => {
    if (needsInitialization && currentPlanner) {
      initializeWeeklyPlanner(examType);
    }
  }, [examType, needsInitialization, initializeWeeklyPlanner, currentPlanner]);

  // --- HANDLER FUNCTIONS ---
  const handleExamChange = (newExamType) => {
    setExamType(newExamType);
  };

  const handleWeeklyDataChange = (day, section, field, value) => {
    const numericValue = (field === 'attempted' || field === 'accuracy') ? Number(value) : value;
    updateWeeklyData(day, section, field, numericValue, examType);
  };

  const handleReviewChange = (field, value) => {
    updateWeeklyReview(field, value, examType);
  };

  const handleWeekOfChange = (newWeekOf) => {
    updateWeeklyPlanner({ weekOf: newWeekOf }, examType);
  };

  const handleDownloadPDF = () => {
    if (currentPlanner) {
      generateWeeklyPDF(currentPlanner, config, examType, currentPlanner.weekOf);
    }
  };

  // Show loading if we don't have the planner data yet
  if (!currentPlanner) {
    return (
      <div className="max-w-7xl mx-auto p-4 md:p-6 bg-gray-100 font-sans text-gray-800 flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-2xl mb-2">Loading your weekly planner...</div>
          <div className="text-gray-600">Setting up your study schedule</div>
        </div>
      </div>
    );
  }

  // Safely destructure with fallbacks
  const {
    weekOf = new Date().toISOString().split('T')[0],
    weeklyData = {},
    weeklyReview = { achievements: '', improvements: '', nextWeekGoals: '' },
  } = currentPlanner;

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-6 bg-gray-100 font-sans text-gray-800">
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 pb-2">
        <h1 className={`text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${config.gradientColors} mb-4 md:mb-0`}>
          {config.fullName}
        </h1>
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex items-center gap-4">
            <ExamSelector
              currentExam={examType}
              onExamChange={handleExamChange}
              gradientColors={config.gradientColors}
            />
            <div className="flex items-center">
              <label className="font-bold text-lg mr-2" htmlFor="weekOf">Week Of:</label>
              <input
                id="weekOf"
                type="date"
                value={weekOf}
                onChange={(e) => handleWeekOfChange(e.target.value)}
                className="border-2 border-gray-300 rounded-lg p-2 text-lg"
              />
            </div>
            {/* Download button - hidden on mobile, shown on desktop */}
            <button
              onClick={handleDownloadPDF}
              className={`hidden md:flex bg-gradient-to-r ${config.gradientColors} text-white px-4 py-2 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 items-center`}
            >
              <DownloadIcon />
              Download PDF
            </button>
          </div>
          {/* Mobile download button - shown only on mobile */}
          <button
            onClick={handleDownloadPDF}
            className={`md:hidden w-full bg-gradient-to-r ${config.gradientColors} text-white px-4 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center mt-2`}
          >
            <DownloadIcon />
            Download PDF
          </button>
        </div>
      </header>

      <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Daily Planning Cards */}
        {daysOfWeek.map((day) => (
          <DaySection
            key={day}
            day={day}
            data={weeklyData[day] || { targets: {}, practice: { attempted: '', accuracy: '' } }}
            handleDataChange={handleWeeklyDataChange}
            config={config}
          />
        ))}

        {/* Weekly Review Section */}
        <div className="sm:col-span-2 lg:col-span-4 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
          <h2 className={`font-bold text-white text-xl p-3 bg-gradient-to-r ${config.gradientColors} flex items-center`}>
            <CheckCircleIcon /> Weekly Review & Planning
          </h2>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-3 text-lg">✅ Key Achievements & Syllabus Coverage</h3>
              <AutoExpandTextarea
                value={weeklyReview.achievements || ''}
                onChange={(e) => handleReviewChange('achievements', e.target.value)}
                placeholder="What targets were met? Which chapters did you complete?"
                minRows={4}
                maxRows={10}
                className="w-full border-2 border-gray-200 rounded-md p-3 focus:border-blue-400 transition-colors"
              />
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-lg">📈 Areas for Improvement</h3>
              <AutoExpandTextarea
                value={weeklyReview.improvements || ''}
                onChange={(e) => handleReviewChange('improvements', e.target.value)}
                placeholder={`Which concepts were difficult? Where did you make mistakes in ${config.practiceLabel.toLowerCase()}?`}
                minRows={4}
                maxRows={10}
                className="w-full border-2 border-gray-200 rounded-md p-3 focus:border-blue-400 transition-colors"
              />
            </div>
            <div>
              <h3 className="font-semibold mb-3 text-lg">🎯 Goals for Next Week</h3>
              <AutoExpandTextarea
                value={weeklyReview.nextWeekGoals || ''}
                onChange={(e) => handleReviewChange('nextWeekGoals', e.target.value)}
                placeholder="Set clear chapter-wise targets for the upcoming week."
                minRows={4}
                maxRows={10}
                className="w-full border-2 border-gray-200 rounded-md p-3 focus:border-blue-400 transition-colors"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WeeklyPlanner;