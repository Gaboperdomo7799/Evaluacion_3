import React from 'react'
import img from '../assets/Model-9.jpg'
const Destacados = () => {
  return (
    <>
    <div className='flex justify-around'>
<h1 className='font-extrabold font-mono'>Productos destacados</h1>
 <button className='bg-gray-200 px-1 py-1'>
    Ver mas
 </button>
    </div>
    <hr className='bg-gray-200' />
    <div className='w-full flex justify-center mb-4'>
<div className='flex flex-1 gap-3 mt-8'>
        <div className='flex flex-col justify-center  items-center'>
            <img src={img} />
            <h1>camiseta</h1>
            <h2>$20</h2>
            <button className='bg-blue-600 py-2 px-2 rounded-lg'>mover al carrito</button>
        </div>
            <div className='flex flex-col justify-center  items-center'>
            <img src={img} />
            <h1>camiseta</h1>
            <h2>$20</h2>
            <button className='bg-blue-600 py-2 px-2 rounded-lg'>mover al carrito</button>
        </div>
            <div className='flex flex-col justify-center  items-center'>
            <img src={img} />
            <h1>camiseta</h1>
            <h2>$20</h2>
            <button className='bg-blue-600 py-2 px-2 rounded-lg'>mover al carrito</button>
        </div>
            <div className='flex flex-col justify-center  items-center'>
            <img src={img} />
            <h1>camiseta</h1>
            <h2>$20</h2>
            <button className='bg-blue-600 py-2 px-2 rounded-lg'>mover al carrito</button>
        </div>

    </div>
    </div>
    
    </>
    
  )
}

export default Destacados