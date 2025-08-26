import React from 'react'
import Login from '../Login/Login'
import Signup from '../Signup/Signup'
import Home from '../Home/Home'

import {BrowserRouter,Routes,Route} from "react-router-dom"
import Home1 from '../Home1/Home1'
import About from '../About/About'
import Contact from '../Contact/Contact'
const Configuration = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login/>}></Route>
            <Route path="/signup" element={<Signup/>}></Route>
            <Route path="/home" element={<Home/>}></Route>
            <Route path="/home1" element={<Home1/>}></Route>
            <Route path="/about" element={<About/>}></Route>
            <Route path="/contact" element={<Contact/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Configuration