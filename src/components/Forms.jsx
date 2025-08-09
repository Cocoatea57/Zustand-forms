import React, { useState } from 'react'
import  useStore  from '../store'



function Forms() {
    const addContact = useStore((state) => state.addContact)

    const[name, setName] = useState('')
    const[phone, setPhone] = useState('')
    const[email, setEmail] = useState('')

    function handleName(e){
        setName(e.target.value)
    }
    function handlePhone(e){
        setPhone(e.target.value)
    }
    function handleEmail(e){
        setEmail(e.target.value)
    }

    //func to handle forms 
    function handleSubmit(e){
        e.preventDefault()
        if(!(name && phone && email)){
            alert('fill all')
            return;
        }
            
            const newContact = {
                name:name,
                phone:phone,
                email:email,
                id: Math.ceil(Math.random() * 50000000000000)
            }
        
        
       addContact(
        newContact
        )
        console.log(addContact)
        setEmail('')
        setPhone('')
        setName('')
    }

  return (
    <div className='w-[500px] h-[400px] bg-blue-400 shadow-xl p-5'>
        <h1 className='text-center font-semibold p-4 text-4xl text-white shadow-xl'>Add Contact</h1>
        <form onSubmit={handleSubmit} className='flex flex-col gap-4 py-8'>
            <div className='shadow-xl'>
                <label >Name</label> <br />
                <input type="text" placeholder='Enter fullname...' name='name' onChange={handleName} value={name}
                className='w-[80%] bg-white p-2 rounded-md '
                />
            </div>
            <div className='shadow-xl'>
                <label >Phone</label><br />
                <input type="tel" placeholder='Enter phone...' name='phone' onChange={handlePhone} value={phone}
                className='w-[80%] bg-white p-2 rounded-md '
                />
            </div>
            <div className='shadow-xl'>
                <label >Email</label> <br />
                <input type="email" placeholder='Enter email address....' name='email' onChange={handleEmail} value={email}
                className='w-[80%] bg-white p-2 rounded-md '
                />
            </div>
            <div>
                <button type='submit' className='bg-green-400 p-1 px-4 shadow-xl rounded-lg'>Save</button>
            </div>
        </form>
    </div>
  )
}

export default Forms