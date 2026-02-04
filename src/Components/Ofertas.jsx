import React from 'react'
import img from '../assets/icons8-truck-50.png'
const Ofertas = () => {
  return (
    <div className='flex justify-center items-center'>
        <div className='bg-gray-400 border-2 border-gray-500 flex gap-3 p-4 m-8'>
 <img src={img} />
 <div className='gap-2'>
<h1 className='font-bold'>Envio gratis</h1>
<h2>envios a todo el pais</h2>
 </div>
  </div>

          <div className='bg-gray-400 border-2 border-gray-500 flex gap-3 p-4 m-8'>
 <img src={img} />
 <div className='gap-2'>
<h1 className='font-bold'>Envio gratis</h1>
<h2>envios a todo el pais</h2>
 </div>

        </div>
              <div className='bg-gray-400 border-2 border-gray-500 flex gap-3 p-4 m-8'>
 <img src={img} />
 <div className='gap-2'>
<h1 className='font-bold'>Envio gratis</h1>
<h2>envios a todo el pais</h2>
 </div>

        </div>

        </div>
    
  )
}

export default Ofertas