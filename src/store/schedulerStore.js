import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

// Helper function to get exam subjects
const getExamSubjects = (examType) => {
  return examType === 'NEET' 
    ? { physics: '', chemistry: '', biology: '' }
    : { physics: '', chemistry: '', mathematics: '' }
}

// Helper function to get initial subject progress
const getInitialProgress = (examType) => {
  return examType === 'NEET'
    ? { physics: 0, chemistry: 0, biology: 0 }
    : { physics: 0, chemistry: 0, mathematics: 0 }
}

// Helper function to create initial daily planner state
const createInitialDailyState = (examType) => ({
  date: new Date().toISOString().split('T')[0],
  schedule: [],
  timeSlots: [],
  targets: getExamSubjects(examType),
  subjects: getInitialProgress(examType),
  practice: { attempted: '', accuracy: '' },
  revision: Array(5).fill(''),
  doubts: '',
  achievements: '',
  timer: 25 * 60,
  isTimerActive: false
})

// Helper function to create initial weekly planner state
const createInitialWeeklyState = (examType) => {
  const getCurrentWeekStart = () => {
    const today = new Date()
    const firstDayOfWeek = new Date(today.setDate(today.getDate() - today.getDay() + 1))
    return firstDayOfWeek.toISOString().split('T')[0]
  }

  const initialDayState = {
    targets: getExamSubjects(examType),
    practice: { attempted: '', accuracy: '' }
  }

  return {
    weekOf: getCurrentWeekStart(),
    weeklyData: {
      Monday: initialDayState,
      Tuesday: initialDayState,
      Wednesday: initialDayState,
      Thursday: initialDayState,
      Friday: initialDayState,
      Saturday: initialDayState,
      Sunday: initialDayState
    },
    weeklyReview: {
      achievements: '',
      improvements: '',
      nextWeekGoals: ''
    }
  }
}

// Helper function to generate time slots
const generateTimeSlots = () => {
  const slots = []
  for (let i = 5; i < 24; i++) {
    slots.push(`${i}:00`)
    slots.push(`${i}:30`)
  }
  return slots
}

// Create default state
const createDefaultState = () => ({
  studentProfile: {
    name: '',
    email: '',
    examType: 'NEET',
    targetYear: new Date().getFullYear() + 1,
    currentClass: '12th'
  },
  dailyPlanners: {
    NEET: createInitialDailyState('NEET'),
    JEE: createInitialDailyState('JEE')
  },
  weeklyPlanners: {
    NEET: createInitialWeeklyState('NEET'),
    JEE: createInitialWeeklyState('JEE')
  },
  activeExamType: 'NEET'
})

const useSchedulerStore = create()(
  persist(
    (set, get) => ({
      ...createDefaultState(),

      // ===== STUDENT PROFILE ACTIONS =====
      updateStudentProfile: (updates) => 
        set((state) => ({
          studentProfile: { ...state.studentProfile, ...updates }
        })),

      // ===== EXAM TYPE MANAGEMENT =====
      setActiveExamType: (examType) => set({ activeExamType: examType }),

      // Get current active daily planner
      getCurrentDailyPlanner: () => {
        const state = get()
        return state.dailyPlanners[state.activeExamType]
      },

      // Get current active weekly planner
      getCurrentWeeklyPlanner: () => {
        const state = get()
        return state.weeklyPlanners[state.activeExamType]
      },

      // ===== UNIFIED DAILY PLANNER ACTIONS =====
      updateDailyPlanner: (updates, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: { 
              ...state.dailyPlanners[targetExam], 
              ...updates 
            }
          }
        }))
      },

      updateTargets: (subject, value, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: {
              ...state.dailyPlanners[targetExam],
              targets: { 
                ...state.dailyPlanners[targetExam].targets, 
                [subject]: value 
              }
            }
          }
        }))
      },

      updateSubjects: (subject, value, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: {
              ...state.dailyPlanners[targetExam],
              subjects: { 
                ...state.dailyPlanners[targetExam].subjects, 
                [subject]: parseInt(value) || 0
              }
            }
          }
        }))
      },

      updateSchedule: (index, field, value, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => {
          const currentSchedule = state.dailyPlanners[targetExam].schedule || []
          const updatedSchedule = [...currentSchedule]
          
          // Ensure we have enough schedule items
          while (updatedSchedule.length <= index) {
            updatedSchedule.push({ text: '', completed: false })
          }
          
          updatedSchedule[index] = { 
            ...updatedSchedule[index], 
            [field]: value 
          }

          return {
            dailyPlanners: {
              ...state.dailyPlanners,
              [targetExam]: {
                ...state.dailyPlanners[targetExam],
                schedule: updatedSchedule
              }
            }
          }
        })
      },

      updatePractice: (field, value, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: {
              ...state.dailyPlanners[targetExam],
              practice: { 
                ...state.dailyPlanners[targetExam].practice, 
                [field]: value 
              }
            }
          }
        }))
      },

      updateRevision: (index, value, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: {
              ...state.dailyPlanners[targetExam],
              revision: state.dailyPlanners[targetExam].revision.map((topic, i) => 
                i === index ? value : topic
              )
            }
          }
        }))
      },

      // ===== WEEKLY PLANNER ACTIONS =====
      updateWeeklyPlanner: (updates, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          weeklyPlanners: {
            ...state.weeklyPlanners,
            [targetExam]: { 
              ...state.weeklyPlanners[targetExam], 
              ...updates 
            }
          }
        }))
      },

      updateWeeklyData: (day, section, field, value, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          weeklyPlanners: {
            ...state.weeklyPlanners,
            [targetExam]: {
              ...state.weeklyPlanners[targetExam],
              weeklyData: {
                ...state.weeklyPlanners[targetExam].weeklyData,
                [day]: {
                  ...state.weeklyPlanners[targetExam].weeklyData[day],
                  [section]: {
                    ...state.weeklyPlanners[targetExam].weeklyData[day][section],
                    [field]: value
                  }
                }
              }
            }
          }
        }))
      },

      updateWeeklyReview: (field, value, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          weeklyPlanners: {
            ...state.weeklyPlanners,
            [targetExam]: {
              ...state.weeklyPlanners[targetExam],
              weeklyReview: {
                ...state.weeklyPlanners[targetExam].weeklyReview,
                [field]: value
              }
            }
          }
        }))
      },

      initializeWeeklyPlanner: (examType = null) => {
        const targetExam = examType || get().activeExamType
        const state = get()
        const currentPlanner = state.weeklyPlanners[targetExam]
        
        // Only initialize if needed
        if (!currentPlanner || !currentPlanner.weeklyData) {
          set((state) => ({
            weeklyPlanners: {
              ...state.weeklyPlanners,
              [targetExam]: createInitialWeeklyState(targetExam)
            }
          }))
        }
      },

      clearWeeklyPlanner: (examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          weeklyPlanners: {
            ...state.weeklyPlanners,
            [targetExam]: createInitialWeeklyState(targetExam)
          }
        }))
      },

      // ===== TIMER ACTIONS =====
      updateTimer: (time, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: { 
              ...state.dailyPlanners[targetExam], 
              timer: Math.max(0, time)
            }
          }
        }))
      },

      toggleTimer: (examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: { 
              ...state.dailyPlanners[targetExam], 
              isTimerActive: !state.dailyPlanners[targetExam].isTimerActive 
            }
          }
        }))
      },

      resetTimer: (minutes, examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: {
              ...state.dailyPlanners[targetExam],
              timer: minutes * 60,
              isTimerActive: false
            }
          }
        }))
      },

      // ===== INITIALIZATION =====
      initializeDailyPlanner: (examType = null) => {
        const targetExam = examType || get().activeExamType
        const state = get()
        const currentPlanner = state.dailyPlanners[targetExam]
        
        // Only initialize if timeSlots are missing or empty
        if (!currentPlanner.timeSlots || currentPlanner.timeSlots.length === 0) {
          const today = new Date().toISOString().split('T')[0]
          const slots = generateTimeSlots()
          
          set((state) => ({
            dailyPlanners: {
              ...state.dailyPlanners,
              [targetExam]: {
                ...state.dailyPlanners[targetExam],
                date: currentPlanner.date || today,
                timeSlots: slots,
                schedule: slots.map((_, index) => 
                  currentPlanner.schedule?.[index] || { text: '', completed: false }
                )
              }
            }
          }))
        }
      },

      // ===== CLEAR DATA ACTIONS =====
      clearDailyPlanner: (examType = null) => {
        const targetExam = examType || get().activeExamType
        set((state) => ({
          dailyPlanners: {
            ...state.dailyPlanners,
            [targetExam]: {
              ...state.dailyPlanners[targetExam],
              targets: getExamSubjects(targetExam),
              subjects: getInitialProgress(targetExam),
              practice: { attempted: '', accuracy: '' },
              revision: Array(5).fill(''),
              doubts: '',
              achievements: ''
            }
          }
        }))
      }
    }),
    {
      name: 'unified-scheduler',
      storage: createJSONStorage(() => localStorage),
      
      // Simple partialize - just exclude timer active states
      partialize: (state) => ({
        ...state,
        dailyPlanners: {
          NEET: {
            ...state.dailyPlanners.NEET,
            isTimerActive: false
          },
          JEE: {
            ...state.dailyPlanners.JEE,
            isTimerActive: false
          }
        }
      }),

      // Simplified rehydration
      onRehydrateStorage: () => (state) => {
        if (state) {
          console.log('Store rehydrated successfully')
          
          // Ensure structure exists
          if (!state.dailyPlanners) {
            state.dailyPlanners = {
              NEET: createInitialDailyState('NEET'),
              JEE: createInitialDailyState('JEE')
            }
          }

          if (!state.weeklyPlanners) {
            state.weeklyPlanners = {
              NEET: createInitialWeeklyState('NEET'),
              JEE: createInitialWeeklyState('JEE')
            }
          }
          
          // Fix any missing planners
          ['NEET', 'JEE'].forEach(examType => {
            if (!state.dailyPlanners[examType]) {
              state.dailyPlanners[examType] = createInitialDailyState(examType)
            }
            if (!state.weeklyPlanners[examType]) {
              state.weeklyPlanners[examType] = createInitialWeeklyState(examType)
            }
          })
        }
      },

      version: 4
    }
  )
)

export default useSchedulerStore