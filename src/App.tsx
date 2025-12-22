import React from 'react'
import './App.css'
import Chip from './component/chip'

function App() {

  return (
    <>
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <h1 className=" text-purple-600">Default Removable</h1>
        <div className="p-10 rounded-xl border border-dashed gap-10 border-purple-600 inline-flex">
          <Chip label="Chip" colorScheme='default' />
          <Chip label="Chip" colorScheme='default' removable={true} onRemove={() => console.log('removed')}  />
        </div>
      </div>
    </>
  )
}

export default App
