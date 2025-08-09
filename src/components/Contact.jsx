import React from 'react'
import useStore from '../store'
import List from './list'


function Contact() {
  return (
    <div className='bg-white rounded-b-lg shadow-xl w-[500px] h-[500px] p-2'>
        <h1 className='text-center text-2xl shadow-xl  rounded-lg'>Contact</h1>
        <div className=''>
            <List/>
        </div>
    </div>
  )
}

export default Contact