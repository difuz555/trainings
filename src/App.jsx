import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { TrainingRecord } from './components/TrainingRecord/TrainingRecord'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TrainingRecord />
    </>
  )
}

export default App
