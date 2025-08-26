import React, { Component } from 'react';
class DynamicRendering extends Component {
  state = {
    fname: "",
    lname: "",
    phno: "",
    date: "",
    mail: "",
    address:""
  };

  handleChange = (e) => {
    this.setState({fname:e.target.value})
  }
  handleChange1 = (e1) =>{
    this.setState({lname:e1.target.value});
  }
  handleChange2 = (e2) =>{
    this.setState({phno:e2.target.value});
  }
  handleChange3 = (e3) =>{
    this.setState({date:e3.target.value});
  }
  handleChange4 = (e4) =>{
    this.setState({mail:e4.target.value});
  }
  handleChange5 = (e5) =>{
    this.setState({address:e5.target.value});
  }
 
  render() {
    return (
      <div style={{ backgroundColor: "skyblue", width:"500px", height:"400px" }}>
        <div>
          <center>
            <label>FIRST NAME</label><br></br>
            <input name="fname" onChange={this.handleChange}/><br></br><br></br>
            <label>LAST NAME</label><br></br>
            <input name="lname" onChange={this.handleChange1}/><br/><br></br>
            <label>PHONE NUMBER</label><br></br>
            <input name="phno" onChange={this.handleChange2}/><br/><br></br>
            <label>DATE OF BIRTH</label><br></br>
            <input type="date" name="date" onChange={this.handleChange3}/><br/><br></br>
            <label>EMAIL</label><br></br>
            <input type="email" name="mail" onChange={this.handleChange4}/><br/><br></br>
            <label>ADDRESS</label><br></br>
            <input type="Address" name="Add" onChange={this.handleChange5}></input>
          </center><br></br>

            <h6>{this.state.fname}</h6>
            <h6>{this.state.lname}</h6> 
            <h6>{this.state.phno}</h6>
            <h6>{this.state.date}</h6>
            <h6>{this.state.mail}</h6>
            <h6>{this.state.address}</h6>
        </div>
      </div>
    );
  }
}

export default DynamicRendering;