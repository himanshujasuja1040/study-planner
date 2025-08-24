import React, { useEffect, useState } from 'react';
import useSchedulerStore from '../store/schedulerStore';

// --- SVG Icon Components (keeping your existing ones) ---
const DnaIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2h1a2 2 0 012-2v-2a2 2 0 012-2h1.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2v.5a2.5 2.5 0 002.5 2.5h1.065M16 20.065V18.5A2.5 2.5 0 0013.5 16h-.5a2 2 0 01-2-2v-.5a2.5 2.5 0 00-2.5-2.5H6.03M12 12l.01.01"></path></svg>;

const FlaskIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 21h6m-3-3v3M4 11a8 8 0 1116 0v1a2 2 0 01-2 2H6a2 2 0 01-2-2v-1zM8 4h8"></path></svg>;

const AtomIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 0c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4z"></path><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"></ellipse><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"></ellipse></svg>;

const TargetIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>;

const TimerIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;

const EditIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>;

const CheckCircleIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>;

const CalculatorIcon = () => <svg className="w-6 h-6 mr-2 inline-block text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>;

const DownloadIcon = () => <svg className="w-5 h-5 mr-2 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>;

// Exam configuration
const examConfig = {
    NEET: {
        name: 'NEET',
        fullName: 'NEET Aspirant\'s Daily Planner',
        subjects: {
            physics: 'Physics',
            chemistry: 'Chemistry', 
            biology: 'Biology'
        },
        subjectIcons: {
            physics: <AtomIcon />,
            chemistry: <FlaskIcon />,
            biology: <DnaIcon />
        },
        placeholders: {
            physics: 'Physics Target (e.g., Thermodynamics)',
            chemistry: 'Chemistry Target (e.g., Chemical Bonding)',
            biology: 'Biology Target (e.g., Human Physiology)'
        },
        gradientColors: 'from-green-600 to-orange-500',
        doubtsPlaceholder: 'Note down difficult concepts or mistakes from MCQs...',
        practiceLabel: 'MCQ Practice'
    },
    JEE: {
        name: 'JEE',
        fullName: 'JEE Aspirant\'s Daily Planner',
        subjects: {
            physics: 'Physics',
            chemistry: 'Chemistry',
            mathematics: 'Mathematics'
        },
        subjectIcons: {
            physics: <AtomIcon />,
            chemistry: <FlaskIcon />,
            mathematics: <CalculatorIcon />
        },
        placeholders: {
            physics: 'Physics Target (e.g., Mechanics)',
            chemistry: 'Chemistry Target (e.g., Organic Reactions)',
            mathematics: 'Mathematics Target (e.g., Calculus)'
        },
        gradientColors: 'from-blue-600 to-purple-500',
        doubtsPlaceholder: 'Note down difficult problems or concepts to revisit...',
        practiceLabel: 'Problem Practice'
    }
};

// PDF Generation Function - Mobile Optimized Single Page
const generatePDF = (plannerData, config, examType, date) => {
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    };

    const formatTime = (timeString) => {
        if (!timeString) return '';
        const [hours, minutes] = timeString.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        return `${hour12}:${minutes} ${ampm}`;
    };

    // Create PDF content as HTML - Optimized for single page and mobile
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${config.fullName} - ${formatDate(date)}</title>
    <style>
        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            font-size: 11px;
            line-height: 1.3;
            color: #333;
            background: white;
            padding: 8px;
            max-width: 100vw;
            overflow-x: hidden;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            display: grid;
            gap: 8px;
        }
        
        .header {
            text-align: center;
            padding: 8px;
            background: linear-gradient(135deg, ${examType === 'NEET' ? '#16a085, #f39c12' : '#3498db, #9b59b6'});
            color: white;
            border-radius: 6px;
            margin-bottom: 8px;
        }
        
        .title {
            font-size: 16px;
            font-weight: bold;
            margin-bottom: 2px;
        }
        
        .date {
            font-size: 12px;
            opacity: 0.9;
        }
        
        .grid-container {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 8px;
        }
        
        .section {
            background: #f8f9fa;
            border: 1px solid #dee2e6;
            border-radius: 6px;
            padding: 8px;
            break-inside: avoid;
        }
        
        .section-title {
            font-size: 12px;
            font-weight: bold;
            color: ${examType === 'NEET' ? '#16a085' : '#3498db'};
            margin-bottom: 6px;
            padding-bottom: 2px;
            border-bottom: 1px solid #dee2e6;
            display: flex;
            align-items: center;
        }
        
        .target-item, .subject-item, .revision-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 4px 6px;
            margin-bottom: 3px;
            background: white;
            border-radius: 3px;
            font-size: 10px;
        }
        
        .progress-container {
            display: flex;
            align-items: center;
            gap: 6px;
        }
        
        .progress-bar {
            width: 40px;
            height: 6px;
            background: #e9ecef;
            border-radius: 3px;
            overflow: hidden;
        }
        
        .progress-fill {
            height: 100%;
            background: ${examType === 'NEET' ? '#16a085' : '#3498db'};
            border-radius: 3px;
        }
        
        .practice-stats {
            display: flex;
            gap: 6px;
        }
        
        .stat-item {
            flex: 1;
            text-align: center;
            padding: 8px 4px;
            background: white;
            border-radius: 4px;
            border: 1px solid #dee2e6;
        }
        
        .stat-value {
            font-size: 14px;
            font-weight: bold;
            color: ${examType === 'NEET' ? '#16a085' : '#3498db'};
            line-height: 1;
        }
        
        .stat-label {
            font-size: 8px;
            color: #666;
            margin-top: 2px;
        }
        
        .schedule {
            max-height: 200px;
            overflow-y: auto;
        }
        
        .schedule-item {
            display: flex;
            align-items: center;
            padding: 3px 6px;
            margin-bottom: 2px;
            background: white;
            border-radius: 3px;
            font-size: 9px;
            border-left: 2px solid ${examType === 'NEET' ? '#16a085' : '#3498db'};
        }
        
        .schedule-item.completed {
            background: #d4edda;
            border-left-color: #28a745;
            text-decoration: line-through;
            opacity: 0.8;
        }
        
        .time-slot {
            font-weight: bold;
            width: 35px;
            margin-right: 8px;
            color: #666;
            font-size: 8px;
        }
        
        .text-area {
            background: white;
            padding: 8px;
            border-radius: 4px;
            border: 1px solid #dee2e6;
            font-size: 9px;
            line-height: 1.4;
            max-height: 80px;
            overflow-y: auto;
            white-space: pre-wrap;
        }
        
        .revision-list {
            max-height: 100px;
            overflow-y: auto;
        }
        
        .revision-item {
            font-size: 9px;
            padding: 3px 6px;
            border-left: 2px solid #ffc107;
        }
        
        .footer {
            text-align: center;
            font-size: 8px;
            color: #666;
            margin-top: 8px;
            padding-top: 6px;
            border-top: 1px solid #dee2e6;
        }
        
        /* Mobile Responsive */
        @media (max-width: 768px) {
            body {
                padding: 4px;
                font-size: 10px;
            }
            
            .grid-container {
                grid-template-columns: 1fr;
                gap: 6px;
            }
            
            .title {
                font-size: 14px;
            }
            
            .section {
                padding: 6px;
            }
            
            .section-title {
                font-size: 11px;
            }
            
            .schedule {
                max-height: 150px;
            }
            
            .text-area {
                max-height: 60px;
                font-size: 8px;
            }
        }
        
        /* Print Styles */
        @media print {
            body {
                font-size: 9px;
                padding: 4px;
            }
            
            .container {
                max-width: 100%;
            }
            
            .grid-container {
                grid-template-columns: 1fr 1fr 1fr;
                gap: 4px;
            }
            
            .section {
                break-inside: avoid;
                padding: 4px;
            }
            
            .schedule {
                max-height: 120px;
            }
            
            .text-area {
                max-height: 50px;
                font-size: 8px;
            }
            
            .revision-list {
                max-height: 60px;
            }
        }
        
        /* Very small screens */
        @media (max-width: 480px) {
            body {
                font-size: 9px;
                padding: 2px;
            }
            
            .header {
                padding: 6px;
            }
            
            .title {
                font-size: 12px;
            }
            
            .section {
                padding: 4px;
            }
            
            .practice-stats {
                flex-direction: column;
                gap: 4px;
            }
            
            .stat-value {
                font-size: 12px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 class="title">${config.fullName}</h1>
            <p class="date">${formatDate(date)}</p>
        </div>

        <div class="grid-container">
            <!-- Left Column -->
            <div>
                <div class="section">
                    <h2 class="section-title">🎯 Targets</h2>
                    ${Object.keys(config.subjects).map(subject => `
                        <div class="target-item">
                            <strong>${config.subjects[subject].substring(0, 4)}:</strong>
                            <span>${plannerData.targets?.[subject]?.substring(0, 20) || 'Not set'}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="section">
                    <h2 class="section-title">📚 Progress</h2>
                    ${Object.keys(config.subjects).map(subject => `
                        <div class="subject-item">
                            <span><strong>${config.subjects[subject].substring(0, 4)}:</strong></span>
                            <div class="progress-container">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: ${plannerData.subjects?.[subject] || 0}%"></div>
                                </div>
                                <span>${plannerData.subjects?.[subject] || 0}%</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="section">
                    <h2 class="section-title">✍️ Practice</h2>
                    <div class="practice-stats">
                        <div class="stat-item">
                            <div class="stat-value">${plannerData.practice?.attempted || 0}</div>
                            <div class="stat-label">Attempted</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-value">${plannerData.practice?.accuracy || 0}%</div>
                            <div class="stat-label">Accuracy</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Middle Column -->
            <div>
                <div class="section">
                    <h2 class="section-title">🗓️ Schedule</h2>
                    <div class="schedule">
                        ${plannerData.timeSlots?.slice(0, 20).map((time, index) => {
                            const scheduleItem = plannerData.schedule?.[index];
                            const isCompleted = scheduleItem?.completed;
                            const text = scheduleItem?.text?.substring(0, 25) || 'Free';
                            
                            return `
                                <div class="schedule-item ${isCompleted ? 'completed' : ''}">
                                    <span class="time-slot">${formatTime(time).substring(0, 5)}</span>
                                    <span>${text}${scheduleItem?.text?.length > 25 ? '...' : ''}</span>
                                    ${isCompleted ? ' ✓' : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>

            <!-- Right Column -->
            <div>
                <div class="section">
                    <h2 class="section-title">🔄 Revision</h2>
                    <div class="revision-list">
                        ${plannerData.revision?.filter(topic => topic?.trim()).slice(0, 5).map((topic, index) => `
                            <div class="revision-item">${index + 1}. ${topic.substring(0, 30)}${topic.length > 30 ? '...' : ''}</div>
                        `).join('') || '<div class="revision-item">No topics added</div>'}
                    </div>
                </div>
                
                <div class="section">
                    <h2 class="section-title">📝 Doubts</h2>
                    <div class="text-area">
                        ${plannerData.doubts?.substring(0, 200) || 'No doubts logged.'}${plannerData.doubts?.length > 200 ? '...' : ''}
                    </div>
                </div>
                
                <div class="section">
                    <h2 class="section-title">✅ Review</h2>
                    <div class="text-area">
                        ${plannerData.achievements?.substring(0, 200) || 'Review pending.'}${plannerData.achievements?.length > 200 ? '...' : ''}
                    </div>
                </div>
            </div>
        </div>

        <div class="footer">
            Generated: ${new Date().toLocaleString()} | ${config.name} Daily Planner
        </div>
    </div>
</body>
</html>`;

    // Create and download the file
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${config.name}_Planner_${date}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Show success message (you can customize this)
    alert('📱 Mobile-friendly planner downloaded! Open the HTML file to view/print your planner.');
};

// Reusable Section Component
const Section = ({ title, children, className = '', gradientColors }) => (
    <div className={`bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden ${className}`}>
        <h2 className={`font-bold text-white text-xl p-3 bg-gradient-to-r ${gradientColors} flex items-center`}>
            {title}
        </h2>
        <div className="p-4">
            {children}
        </div>
    </div>
);

// Exam Selector Component
const ExamSelector = ({ currentExam, onExamChange, gradientColors }) => (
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
);

// Auto-expanding textarea component
const AutoExpandTextarea = ({ value, onChange, placeholder, minRows = 2, maxRows = 8, className = "" }) => {
    const textareaRef = React.useRef(null);
    
    React.useEffect(() => {
        const textarea = textareaRef.current;
        if (textarea) {
            // Reset height to auto to get the correct scrollHeight
            textarea.style.height = 'auto';
            
            // Calculate the number of rows needed
            const lineHeight = parseInt(window.getComputedStyle(textarea).lineHeight);
            const padding = parseInt(window.getComputedStyle(textarea).paddingTop) * 2;
            const minHeight = lineHeight * minRows + padding;
            const maxHeight = lineHeight * maxRows + padding;
            
            // Set height based on content, respecting min and max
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

// Expandable input list component
const ExpandableInputList = ({ items, onChange, placeholder, maxItems = 10 }) => {
    const addNewItem = () => {
        if (items.length < maxItems) {
            const newItems = [...items, ''];
            onChange(newItems);
        }
    };
    
    const removeItem = (index) => {
        if (items.length > 1) {
            const newItems = items.filter((_, i) => i !== index);
            onChange(newItems);
        }
    };
    
    const updateItem = (index, value) => {
        const newItems = [...items];
        newItems[index] = value;
        onChange(newItems);
    };
    
    // Auto-add new item when last item has content
    React.useEffect(() => {
        const lastItem = items[items.length - 1];
        if (lastItem && lastItem.trim() && items.length < maxItems) {
            addNewItem();
        }
    }, [items]);
    
    return (
        <div className="space-y-2">
            {items.map((item, index) => (
                <div key={index} className="flex items-center group">
                    <input
                        type="text"
                        value={item}
                        onChange={(e) => updateItem(index, e.target.value)}
                        placeholder={`${placeholder} ${index + 1}`}
                        className="flex-1 border-b-2 p-1 focus:border-blue-400 transition-colors"
                    />
                    {items.length > 1 && (
                        <button
                            onClick={() => removeItem(index)}
                            className="ml-2 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-all duration-200 p-1"
                            title="Remove item"
                        >
                            ✕
                        </button>
                    )}
                </div>
            ))}
            {items.length < maxItems && (
                <button
                    onClick={addNewItem}
                    className="text-blue-500 hover:text-blue-700 text-sm flex items-center transition-colors duration-200 mt-2"
                >
                    <span className="mr-1">+</span> Add another item
                </button>
            )}
        </div>
    );
};

// Expandable schedule component
const ExpandableSchedule = ({ timeSlots, schedule, onScheduleChange, config }) => {
    const [showAll, setShowAll] = useState(false);
    const displaySlots = showAll ? timeSlots : timeSlots.slice(0, 12);
    
    return (
        <div className="space-y-2">
            <div className="h-[60vh] overflow-y-auto pr-2">
                {displaySlots.map((time, index) => (
                    <div key={index} className="flex items-center mb-2 p-2 rounded-md hover:bg-gray-50 group transition-colors">
                        <span className="w-20 text-sm font-semibold text-gray-500">{time}</span>
                        <AutoExpandTextarea
                            value={schedule[index]?.text || ''}
                            onChange={(e) => onScheduleChange(index, 'text', e.target.value)}
                            placeholder={`${Object.values(config.subjects).join(', ')}, Break...`}
                            minRows={1}
                            maxRows={3}
                            className={`flex-1 border-b bg-transparent mx-2 px-2 py-1 focus:border-blue-400 ${
                                schedule[index]?.completed ? 'line-through text-gray-400' : ''
                            }`}
                        />
                        <input
                            type="checkbox"
                            checked={schedule[index]?.completed || false}
                            onChange={(e) => onScheduleChange(index, 'completed', e.target.checked)}
                            className="ml-2 w-5 h-5 accent-green-600"
                        />
                    </div>
                ))}
            </div>
            {timeSlots.length > 12 && (
                <div className="text-center pt-2 border-t">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="text-blue-500 hover:text-blue-700 text-sm transition-colors"
                    >
                        {showAll ? 'Show Less' : `Show All ${timeSlots.length} Time Slots`}
                    </button>
                </div>
            )}
        </div>
    );
};

// Main component
const DailyPlanner = () => {
    const [examType, setExamType] = useState('NEET');
    const config = examConfig[examType];

    // --- ZUSTAND STORE (Simple destructuring) ---
    const dailyPlanners = useSchedulerStore((state) => state.dailyPlanners);
    const setActiveExamType = useSchedulerStore((state) => state.setActiveExamType);
    const updateDailyPlanner = useSchedulerStore((state) => state.updateDailyPlanner);
    const updateTargets = useSchedulerStore((state) => state.updateTargets);
    const updateSubjects = useSchedulerStore((state) => state.updateSubjects);
    const updateSchedule = useSchedulerStore((state) => state.updateSchedule);
    const updatePractice = useSchedulerStore((state) => state.updatePractice);
    const updateRevision = useSchedulerStore((state) => state.updateRevision);
    const updateTimer = useSchedulerStore((state) => state.updateTimer);
    const toggleTimer = useSchedulerStore((state) => state.toggleTimer);
    const resetTimer = useSchedulerStore((state) => state.resetTimer);
    const initializeDailyPlanner = useSchedulerStore((state) => state.initializeDailyPlanner);

    // Get current planner data safely
    const currentPlanner = dailyPlanners?.[examType];
    
    // Check if we need to initialize
    const needsInitialization = !currentPlanner?.timeSlots || currentPlanner.timeSlots.length === 0;

    // --- EFFECTS ---
    useEffect(() => {
        setActiveExamType(examType);
    }, [examType, setActiveExamType]);

    useEffect(() => {
        if (needsInitialization && currentPlanner) {
            console.log('Initializing planner for:', examType);
            initializeDailyPlanner(examType);
        }
    }, [examType, needsInitialization, initializeDailyPlanner, currentPlanner]);

    // Timer effect
    useEffect(() => {
        if (!currentPlanner?.timer && currentPlanner?.timer !== 0) return;
        
        let interval = null;
        if (currentPlanner.isTimerActive && currentPlanner.timer > 0) {
            interval = setInterval(() => {
                updateTimer(currentPlanner.timer - 1, examType);
            }, 1000);
        } else if (currentPlanner.timer === 0 && currentPlanner.isTimerActive) {
            toggleTimer(examType);
        }
        
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [currentPlanner?.isTimerActive, currentPlanner?.timer, examType, updateTimer, toggleTimer]);

    // --- HANDLER FUNCTIONS ---
    const handleExamChange = (newExamType) => {
        setExamType(newExamType);
    };

    const handleScheduleChange = (index, field, value) => {
        updateSchedule(index, field, value, examType);
    };
    
    const handleSubjectChange = (subject, value) => {
        updateSubjects(subject, value, examType);
    };

    const handleTargetChange = (subject, value) => {
        updateTargets(subject, value, examType);
    };
    
    const handlePracticeChange = (field, value) => {
        updatePractice(field, value, examType);
    };
    
    const handleRevisionChange = (index, value) => {
        updateRevision(index, value, examType);
    };

    const handleTimerToggle = () => {
        toggleTimer(examType);
    };
    
    const handleResetTimer = (minutes) => {
        resetTimer(minutes, examType);
    };

    const handleDateChange = (newDate) => {
        updateDailyPlanner({ date: newDate }, examType);
    };

    const handleDoubtsChange = (value) => {
        updateDailyPlanner({ doubts: value }, examType);
    };

    const handleAchievementsChange = (value) => {
        updateDailyPlanner({ achievements: value }, examType);
    };

    const handleDownloadPDF = () => {
        if (currentPlanner) {
            generatePDF(currentPlanner, config, examType, currentPlanner.date);
        }
    };

    // Show loading if we don't have the planner data yet
    if (!currentPlanner) {
        return (
            <div className="max-w-7xl mx-auto p-4 md:p-6 bg-gray-100 font-sans text-gray-800 flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="text-2xl mb-2">Loading your planner...</div>
                    <div className="text-gray-600">Setting up your study schedule</div>
                </div>
            </div>
        );
    }

    // Safely destructure with fallbacks
    const {
        date = new Date().toISOString().split('T')[0],
        schedule = [],
        timeSlots = [],
        targets = {},
        subjects = {},
        practice = { attempted: '', accuracy: '' },
        revision = Array(5).fill(''),
        doubts = '',
        achievements = '',
        timer = 25 * 60,
        isTimerActive = false
    } = currentPlanner;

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
                        <input 
                            type="date" 
                            value={date} 
                            onChange={(e) => handleDateChange(e.target.value)} 
                            className="border-2 border-gray-300 rounded-lg p-2 text-lg"
                        />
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

            <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                    <Section title={<><TargetIcon/> Daily Targets</>} gradientColors={config.gradientColors}>
                        {Object.keys(config.subjects).map((subject) => (
                            <div key={subject} className="mb-3">
                                <AutoExpandTextarea
                                    value={targets[subject] || ''}
                                    onChange={(e) => handleTargetChange(subject, e.target.value)}
                                    placeholder={config.placeholders[subject]}
                                    minRows={1}
                                    maxRows={4}
                                    className="w-full border-2 border-gray-200 rounded-md p-2 focus:border-blue-400"
                                />
                            </div>
                        ))}
                    </Section>
                    
                    <Section title={<>📚 Subject Progress</>} gradientColors={config.gradientColors}>
                        {Object.keys(config.subjects).map((subject) => (
                            <div key={subject} className="mb-3">
                                <label className="font-semibold flex items-center">
                                    {config.subjectIcons[subject]}
                                    <span className="text-gray-700">{config.subjects[subject]}</span>
                                </label>
                                <div className="flex items-center">
                                    <input 
                                        type="range" 
                                        min="0" 
                                        max="100" 
                                        value={subjects[subject] || 0} 
                                        onChange={(e) => handleSubjectChange(subject, e.target.value)} 
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                                    />
                                    <span className="ml-3 font-semibold">{subjects[subject] || 0}%</span>
                                </div>
                            </div>
                        ))}
                    </Section>
                    
                    <Section title={<>✍️ {config.practiceLabel}</>} gradientColors={config.gradientColors}>
                        <div className="flex space-x-4">
                            <input 
                                type="number" 
                                value={practice.attempted || ''} 
                                onChange={(e) => handlePracticeChange('attempted', e.target.value)} 
                                className="w-full border-2 rounded-md p-2" 
                                placeholder="Attempted"
                            />
                            <input 
                                type="number" 
                                value={practice.accuracy || ''} 
                                onChange={(e) => handlePracticeChange('accuracy', e.target.value)} 
                                className="w-full border-2 rounded-md p-2" 
                                placeholder="Accuracy %"
                            />
                        </div>
                    </Section>
                </div>

                {/* Middle Column */}
                <div className="space-y-6">
                    <Section title={<><TimerIcon/> Pomodoro Timer</>} gradientColors={config.gradientColors}>
                        <div className="text-center">
                            <p className="text-6xl font-mono mb-4">
                                {`${String(Math.floor(timer / 60)).padStart(2, '0')}:${String(timer % 60).padStart(2, '0')}`}
                            </p>
                            <div className="flex flex-wrap justify-center gap-2">
                                <button 
                                    onClick={handleTimerToggle} 
                                    className="bg-green-500 text-white px-4 py-2 rounded-md flex-grow"
                                >
                                    {isTimerActive ? 'Pause' : 'Start'}
                                </button>
                                <button 
                                    onClick={() => handleResetTimer(45)} 
                                    className="bg-blue-500 text-white px-4 py-2 rounded-md flex-grow"
                                >
                                    Study (45)
                                </button>
                                <button 
                                    onClick={() => handleResetTimer(15)} 
                                    className="bg-yellow-500 text-white px-4 py-2 rounded-md flex-grow"
                                >
                                    Break (15)
                                </button>
                            </div>
                        </div>
                    </Section>
                    
                    <Section title="🗓️ 30-Minute Study Blocks" gradientColors={config.gradientColors}>
                        <ExpandableSchedule
                            timeSlots={timeSlots}
                            schedule={schedule}
                            onScheduleChange={handleScheduleChange}
                            config={config}
                        />
                    </Section>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <Section title={<><DnaIcon/> Revision Checklist</>} gradientColors={config.gradientColors}>
                        <ExpandableInputList
                            items={revision.length > 0 ? revision : ['']}
                            onChange={(newRevision) => {
                                // Update all revision items at once
                                newRevision.forEach((item, index) => {
                                    handleRevisionChange(index, item);
                                });
                                // Clear any extra items if list got shorter
                                if (newRevision.length < revision.length) {
                                    for (let i = newRevision.length; i < revision.length; i++) {
                                        handleRevisionChange(i, '');
                                    }
                                }
                            }}
                            placeholder="Revision Topic"
                            maxItems={10}
                        />
                    </Section>
                    
                    <Section title={<><EditIcon/> Doubts / Mistakes Log</>} gradientColors={config.gradientColors}>
                        <AutoExpandTextarea
                            value={doubts || ''}
                            onChange={(e) => handleDoubtsChange(e.target.value)}
                            placeholder={config.doubtsPlaceholder}
                            minRows={3}
                            maxRows={8}
                            className="w-full border-2 border-gray-200 rounded-md p-2 focus:border-blue-400"
                        />
                    </Section>
                    
                    <Section title={<><CheckCircleIcon/> End-of-Day Review</>} gradientColors={config.gradientColors}>
                        <AutoExpandTextarea
                            value={achievements || ''}
                            onChange={(e) => handleAchievementsChange(e.target.value)}
                            placeholder="Did you meet today's targets? What are the key takeaways?"
                            minRows={3}
                            maxRows={8}
                            className="w-full border-2 border-gray-200 rounded-md p-2 focus:border-blue-400"
                        />
                    </Section>
                </div>
            </main>
        </div>
    );
};

export default DailyPlanner;