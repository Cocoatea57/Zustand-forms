import React from 'react' 
import useStore from '../store'


function List() {
  const contacts = useStore((state) => state.contacts)
  return (
    <div>
      {
        contacts.map((contact) => { return(
          <div key={contact.id} className='flex justify-around m-2 p-2 bg-slate-300 shadow-xl rounded-lg '>
            <div className='flex items-center'>
              <h1 className='bg-blue-500 text-xl px-4 p-2 font-bold rounded-full'>{contact.name.charAt(0)}</h1>
            </div>
            <div>
              <h1 className='text-sm font-bold'>{contact.name}</h1>
              <p className='text-sm'>{contact.phone}</p>
              <p className='text-sm'>{contact.email}</p>
            </div>
            <div className='flex items-center gap-4  '>
              <button className='bg-green-600 rounded-full p-2 font-bold border shadow xl'>Edit</button>
              <button className='bg-red-500 rounded-full p-2 font-bold border shadow-xl'>Delete</button>
            </div>
          </div>
        )
          
        })
      }
    </div>
  )
}

export default List