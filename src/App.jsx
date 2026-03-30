import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/logo.webp  '
import './App.css'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Services from './Pages/Services'
import Prompts from './Pages/Prompts'
 
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar'
 

 



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="app">
      <Navbar/>
    <Routes>
<Route path='#' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/contact' element={<Contact/>}/> 
<Route path='/services' element={<Services/>}/>
<Route path='/prompts' element={<Prompts/>}/>
 
</Routes>

 <Home/>
 <About/>
 <Contact/> 
 <Services/>
 <Prompts/>
 
      </div>
     </>
  )
}

export default App
