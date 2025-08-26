import React from 'react'
import {useNavigate} from 'react-router-dom'
import Button from '@mui/material/Button';

import './Signup.css'
import DynamicRendering from '../DynamicRendering/DynamicRendering';

const Signup = () => {
        const navigate = useNavigate();
        const handleHome = () =>{
            navigate("/home");
        } 
  return (
      <center>
    <div className='sss'>
        <div className='signup'>
        <div >
        <div className='square'>
            <h2>SIGNUP</h2>

        <DynamicRendering/><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br><br></br>
    
        <Button variant="contained" color="success" onClick={handleHome}>Home</Button>
        
        </div>
        </div>
    </div>
    </div>
        </center>   
  )
}

export default Signup