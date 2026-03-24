import React, { useEffect, useState } from 'react'
import Habits from './habits.jsx'
import { supabase } from './supabase-client.jsx'
import { useNavigate } from 'react-router'

const Two = ({ }) => {
  let nav = useNavigate()

  let [myTasks, setMyTasks] = useState({ tasks: "" })

  let [displayTasks, setDisplayTasks] = useState([])

  let [myNotes, setNotes] = useState({ Notes: "" })

  let [displayNotes, setDisplayNotes] = useState([])

  let [isDisplay, setDisplay] = useState(false)

  let [isBtnDisplay, setBtnDisplay] = useState(true)

  let [noHabitsDisplay, setHabitsDisplay] = useState(false)

  let [mainHabit, setMainHabitDisplay] = useState(false)

  let [myVal2, setMyVal2] = useState({ habitName: "" })

  let [isHabitDisplay, setHabitDisplay] = useState(false)

  let [createOrReplace, setCreateOrReplace] = useState(localStorage.getItem("mainHabitName") ? "Replace habit" : "Create a habit")


  let [mainHabitDisplayy, setMainHabitDisplayy] = useState(localStorage.getItem("mainHabitName") ? true : false)

  let [deletingId, setDeletingId] = useState(null)




  useEffect(() => {
    if (localStorage.getItem("myTitle") !== null || localStorage.getItem("myTitle") !== "") {
      setMainHabitDisplay(true)
    }

  }, [])



  function handleInputChange(e) {
    setMyTasks((prev) => ({ ...prev, tasks: e.target.value }))
  }

  async function getTask() {

    const { error } = await supabase.from("ToDoList").insert(myTasks)

    if (error) {
      console.error(error.message)
      return
    }

    fetchTask()

  }

  async function fetchTask() {
    const { data } = await supabase.from("ToDoList").select("*")
    setDisplayTasks(data)
  }

  useEffect(() => {
    fetchTask()
  }, [])


  async function saveNotes() {
    let { error } = await supabase.from("Notes").insert(myNotes)

    if (error) {
      console.error(error.message)
      return
    }

    fetchNotes()

  }

  async function fetchNotes() {
    let { data } = await supabase.from("Notes").select("*")
    setDisplayNotes(data)
  }

  useEffect(() => {
    fetchNotes()
  }, [])



  function createHabit() {
    setDisplay(true)
    setBtnDisplay(false)

  }

  function handleTitleChange(e) {
    setMyVal2(({ habitName: e.target.value }))
    setHabitDisplay(true)

  }

  async function habitCreated() {
    if (myVal2 == "") {
      return
    }
    setDisplay(false)
    setBtnDisplay(true)
    setMainHabitDisplayy(true)
    nav("/habits")
    let { error } = await supabase.from("Habits").insert(myVal2)
    if (error) {
      console.error(error.message)
      return
    }


  }

  async function delTask(id) {
    if (deletingId) return

    setDeletingId(id)

    setTimeout(async () => {
      const { error } = await supabase.from("ToDoList").delete().eq("id", id)

      if (error) {
        console.error(error.message)
        setDeletingId(null)
        return
      }

      fetchTask()
      setDeletingId(null)
    }, 1000)
  }

  function handleNotesChange(e) {
    setNotes((prev) => ({ ...prev, Notes: e.target.value }))
  }

  async function delNote(id) {
    let { error } = await supabase.from("Notes").delete().eq("id", id)
    if (error) {
      console.error(error.message)
      return
    }

    fetchNotes()
  }



  return (
    <>


      <div className="main-layout">
        <div className="container">
          <h1 className='toDoListTxt'>To Do List</h1>
          <input type="text" className="myTxt" onChange={handleInputChange} /><br /><br />
          <button className="enterTask" onClick={getTask}>Submit</button>
          {displayTasks.map((task, id) => <li key={id} className={deletingId === task.id ? "deleting" : ""}>
            {task.tasks}
            <button className="delBtn" onClick={() => delTask(task.id)}>
              {deletingId === task.id ? "..." : "Delete"}
            </button>
          </li>
          )}






        </div>

        <div className="notesContainer">
          <h1 className="notes">My Notes</h1>
          <textarea
            className="myNotes"
            onChange={handleNotesChange}
            placeholder="Captured thoughts..."
          />
          <button className="saveNotesBtn" onClick={saveNotes}>Save Note</button>
          {displayNotes.map((note, id) => (
            <li key={id} className="noteItem">
              {note.Notes}
              <button className="delNoteBtn" onClick={() => delNote(note.id)}>Delete</button>
            </li>
          ))}
        </div>



        <div className="habitContainer">
          <h1 className='habitTxt'>Habit Tracker</h1>
          <div className="createFirstHabit"><p style={noHabitsDisplay ? { display: 'flex' } : { display: "block" }}></p>
            <button className="createHabit" style={isBtnDisplay ? { display: 'block' } : { display: 'none' }}
              onClick={createHabit}>Create habit</button>
          </div>
        </div>

        <div className="askCreateHabitC">
          <div className='askCreateHabit' style={isDisplay ? { display: "block" } : { display: "none" }}>
            <input className='addAHabit' placeholder='Title' onChange={handleTitleChange}></input>
            <button className='createHabitAsk' onClick={habitCreated}>Create Habit</button>
          </div>
        </div>



      </div >







    </>

  )
}

export default Two

