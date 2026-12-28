import {
  createContext,
  useContext,
  useEffect,
  useState
} from 'react'

const MarksContext = createContext()

export function MarksProvider({ children }) {

  const [marks, setMarks] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem('student-marks')
      ) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('student-marks', JSON.stringify(marks))
  }, [marks])

  const addMark = (newMark) => {
    setMarks(current => [
      ...current,
      {
        ...newMark,
        id: `${Date.now()}-${Math.random()}`
      }
    ])
  }

  const deleteMark = (id) => {
    setMarks(current =>
      current.filter(mark => mark.id !== id)
    )
  }

  return (
    <MarksContext.Provider value={{ marks, addMark, deleteMark }}>
      {children}
    </MarksContext.Provider>
  )
}

export function useMarks() {
  return useContext(MarksContext)
}