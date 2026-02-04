import React, { useEffect, useState } from 'react'
import img from '../assets/icons8-search.svg'
const Dash = () => {

const [productos,setProductos] = useState([]);
useEffect(() => {
  try{
  
  fetch("http://localhost:5000/Productos")
  .then(response => response.json())
  .then(data => { console.log("get exitoso",data)
   setProductos (data);
  })

  }catch(error){
    console.error(error)
  }


}, []);

const HTMLproductos = productos.map((productos) => {
  return (
    <div className='flex' key={productos.id}>
          <img src={img} />
      <h3>{productos.nombre}</h3>
       <h3>{productos.precio}</h3>
   <div className="flex gap-4">
        <button
         
          className="px-4 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600"
        >
          Editar 
        </button>
        <button
          
          className="px-4 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
        >
          Eliminar
        </button>
      </div>
    </div>)})

  return (
    < >

    <div className='w-screen min-h-screen flex '>

<div className=' w-1/4'>

<div className='flex flex-col bg-gray-400 pl-4 '>
<div className='flex hover:bg-blue-600 curosr-pointer transform transition-transform ease-in-out hover:text-white'>
    <img src={img} />
    <h1>Dashboard</h1>
</div>
<div className='flex hover:bg-blue-600 curosr-pointer transform transition-transform ease-in-out hover:text-white'>
    <img src={img} />
    <h1>producto</h1>
</div>
<div className='flex hover:bg-blue-600 curosr-pointer transform transition-transform ease-in-out hover:text-white'>
    <img src={img} />
    <h1>Agregar producto</h1>
</div>
<div className='flex hover:bg-blue-600 curosr-pointer transform transition-transform ease-in-out hover:text-white'>
    <img src={img} />
    <h1>Salir</h1>
</div>

</div>
</div>

<div className='w-full px-8 mt-8 gap-4'>
    <div className='flex flex-col'>
<h1>Administrar Produtos</h1>
<hr className='bg-gray-300' />
<div className='w-1/2'>
<button className='bg-blue-500 px-2 py-1 '>
    Agregar nuevo producto
</button>
{HTMLproductos}

    </div>
</div>



    </div>

</div>




    



    </>
    
  )
}

export default Dash