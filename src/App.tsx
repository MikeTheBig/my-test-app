import React from 'react'
import './App.css'
import Chip from './component/chip'

function App() {

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className=" font-sm text-purple-600">Default Removable</h1>
        <div className="p-10 rounded-xl border border-dashed gap-10 border-purple-600 inline-flex">
          <Chip label="Chip" />
          <Chip label="Chip" removable={true} onRemove={() => alert('removed')}  />
        </div>
      </div>
    </>
  )
}

export default App
