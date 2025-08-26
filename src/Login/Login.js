import React from 'react'
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';

import './Login.css'
import Parent from '../Props/Parent';


const Login = (props) => {
    const navigate = useNavigate();
    const handleHome = () =>{
         navigate("/home")
    }
    const handleSignup = () =>{
        navigate("/signup")
   }
   
  return(
    <div className='login'>
      <h1>{props.doc}</h1>
        <div className='background'>
        <div className='box'>
        <center>
        {/* <h1>Give Your Best</h1> */}
        <u style={{color: "white"}}><h1 className='color'>LOGIN PAGE</h1></u>
        <Parent/>
        
        <form>
            <label style={{color: "yellow"}}>UserName : </label>
           <input type="text"></input><br></br><br></br>
           <label style={{color: "yellow"}}>Password : </label>
           <input type="text"></input>
        </form><br></br>
        <div className='frgtpswd'>
        <Button  color="white" onClick={handleSignup} >Forget Password</Button><br></br><br></br>
        </div>
        <Button variant="contained" color="success" onClick={handleHome}>Login</Button>
        
        </center>
        </div>
       
        </div>
    </div>
  )
}

export default Login