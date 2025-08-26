import React from "react";
import Counter from "../Counter/Counter";
import { useNavigate } from 'react-router-dom';

import './Home.css'
const Home = () => {
  const navigate = useNavigate();
        const handleHome1 = () =>{
            navigate("/home1");
        }
  return (
    <>
    {/* <div style={{background:"https://i.pinimg.com/736x/8a/70/32/8a7032d6a0cbfb6a1598344fde345c14.jpg"}}> */}
    <div className="bgd">
    <div>
      <center>
        <h1 style={{color: "green"}}>Give Your Best</h1>
        <p>
          <u>There are many members who lost their lives during birth or after birth. Please help with your Kindfull heart.</u>
        </p>
        <br></br>
        <Counter/>

      </center>
      <br></br>
      <br></br>
      
      <div>
        <div className="product-container">
          <div className="orderlist">
            <h4>PRODUCTS</h4>
            <ol>
              <li>Money</li>
              <li>Food</li>
              <li>Clothes</li>
            </ol>
          </div>
          <div className="unorderlist">
            <ul>
              <h4>MEMBERS</h4>
              <li>Under 18</li>
              <li>18 and above</li>
              <li>Above 60</li>
            </ul>
          </div>
        </div>
      </div>
      <center>
        <div><br></br><br></br><br></br>
        <h2>Let us Help them...!!</h2>
        <button onClick={handleHome1}>Continue</button></div>
      </center>
    </div>
    </div>
    {/* </div> */}
    </>
  );
};
export default Home;
