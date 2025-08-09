import React from 'react'
import Forms from './components/Forms'
import Contact from './components/Contact'

function App() {
  return (
    <div className='flex flex-wrap h-screen items-center justify-center gap-4'>
    <Forms/>
    <Contact/>
    </div>
  )
}

export default App