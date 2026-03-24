import React, { useEffect, useState } from 'react'
import { supabase } from './supabase-client'
import { useNavigate } from 'react-router'

const Habits = () => {
    let nav = useNavigate()
    let [habitName, setHabitName] = useState([])

    async function FetchHabitName() {
        let { error, data } = await supabase.from("Habits").select("*")
        if (error) {
            console.error(error.message)
            return
        }
        setHabitName(data)
    }

    useEffect(() => {
        console.log("Hi")
    }, [])

    function back() {
        nav("/")
    }

    useEffect(() => {
        FetchHabitName()
    }, [])

    return (
        <div className='habitsPage'>
            <button className='backBtn' onClick={back}>
                Back to Hub
            </button>

            <div className='mainHabitC'>
                <div className='habitsPanel'>
                    <div className='habitsHeader'>
                        <div className='habitsHeaderContent'>
                            <h1 className='habitsHeaderTitle'>Habit Tracking</h1>
                            <p className='habitsHeaderSub'>Visualize your consistency and build a better you.</p>
                        </div>
                    </div>

                    <div className='myHabits'>
                        <div className='nameOfHabit'>
                            {habitName.map((habit, index) => (
                                <div key={index} className='habitTag'>
                                    <span className='habitDot'></span>
                                    {habit.habitName}
                                </div>
                            ))}
                        </div>

                        <div className='habitGridContainer'>
                            <div className='monthsRow'>
                                <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span>
                                <span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span>
                            </div>
                            <div className='qeckboxC'>
                                {Array.from({ length: 371 }).map((_, i) => (
                                    <input key={i} type='checkbox' className='myCheckboxes' />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Habits
