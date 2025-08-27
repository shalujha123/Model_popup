import React, { useState } from "react"
import Model from "./Model";


const App = () => {
  const [open, setOpen] = useState(false)

  return(
    <div>
      <h2>Model</h2>
      <button onClick={() => setOpen(true)}>Open Model</button>

      <Model isOpen={open} onClose={() => setOpen(false)} title="Demo Model">
        <p>This is demo model</p>
        <button onClick={() => setOpen(false)}>Close Model</button>
      </Model>

    </div>
  )
}

export default App;