import React from 'react'
import { useNavigate } from 'react-router-dom'
import './ModelLab1.css'
const ModelLab1 = () => {
const navigate = useNavigate();
const handle1=()=>{
    navigate("/");
}
const handleHome=()=>{
    navigate("/homepage");
}
const handleAbout=()=>{
    navigate("/about");
}
const handleProject=()=>{
    navigate("/project");
}
const handleContact=()=>{
    navigate("/contact");
}

  return (
    <div className='navbar'>
        <h1 className='navbar1' style={{color:"white"}} onClick={handle1}>NAVBAR</h1>
         <a><h3 className='home'  onClick={handleHome} style={{color:"white"}}>Home</h3></a> 
         <a> <h3 className='about' href="#" onClick={handleAbout} style={{color:"white"}}>About</h3></a>
         <a> <h3 className='project' href="#" onClick={handleProject} style={{color:"white"}}>Project</h3></a>
         <a> <h3 className='contact' href="#" onClick={handleContact} style={{color:"white"}}>Contact</h3></a>
    </div>
  )
}

export default ModelLab1