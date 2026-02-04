import React from 'react'
import {Route, Routes} from "react-router-dom"
import HomePages from './Pages/HomePages'
import Blog from './Pages/Blog'
function App() {

  return (

    <Routes>
      <Route path="/" element={<HomePages />} />
       <Route path="/Blog" element={<Blog />} />
       
    </Routes>
  
   
  )
}

export default App
