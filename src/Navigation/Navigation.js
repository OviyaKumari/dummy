import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import ModelLab1 from '../ModelLab/ModelLab1'
import Contact1 from '../ModelLab/Contact1'
import HomePage from '../ModelLab/HomePage'
import Project from '../ModelLab/Project'
import About1 from '../ModelLab/About1'
const Navigation = () => {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<ModelLab1/>}></Route>
            <Route path="/homepage" element={<HomePage/>}></Route>
            <Route path="/project" element={<Project/>}></Route>
            <Route path="/about" element={<About1/>}></Route>
            <Route path="/contact" element={<Contact1/>}></Route>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Navigation