import { HashRouter, Route, Routes } from 'react-router-dom'
import One from './1.jsx'
import Habits from './habits.jsx'
function App() {

  return (
    <>
      <HashRouter>
        <Routes>
          <Route path="/" element={<One />}></Route>
          <Route path="/habits" element={<Habits/>}></Route>
        </Routes>
      </HashRouter>

    </>
  )
}

export default App
