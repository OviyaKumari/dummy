import React from 'react'
import {useNavigate} from 'react-router-dom'
const Donate = () => {
const navigate = useNavigate()
const handleDonate =()=>{
    navigate("/")
}
  return (
    <div>
        <button>Donate</button>
        <button onClick={handleDonate}>Donate</button>
    </div>
  )
}

export default Donate