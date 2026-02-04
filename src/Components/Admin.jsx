import React from 'react'
import img from '../assets/icons8-two-tickets-50.png'
const Admin = () => {
  return (
    <div className='bg-black flex justify-center items-center py-4 text-white'>
        <h1 className=' '>Panel de administracion</h1>
        <div>
            <img  className='font-white' src={img} />
        </div>
    </div>
  )
}

export default Admin