import Taskform from "./Taskform";
import Processapp from "./Processapp";
import Tasklist from "./Tasklist";

import React from 'react'

export default function App() {
  return (
    <div>
      <h1>Task Buddy</h1>
      <p>Your Friendly Task Manager</p>
      <Taskform />
      <Processapp />
      <Tasklist />
      <button>Clear all Task</button>
    </div>
  )
}
