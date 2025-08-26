import React, { useState } from 'react';
import './Home1.css'
import { useNavigate } from 'react-router-dom';

const MainPage = () => {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState('');
  const [productType, setProductType] = useState('Money'); 
  const [address, setAddress] = useState(''); 
  const [cart, setCart] = useState([]); 

  const handleAddToCart = () => {
    const item = {
      productType,
      amount,
      donorName,
      address: productType !== 'Money' ? address : '', 
    };

    setCart([...cart, item]);
    setDonorName('');
    setAmount('');
    setProductType('Money');
    setAddress('');
    alert(`Added ₹{productType} donation to cart!`);
  };

  const handleSubmitDonation = () => {
    console.log('Donation Summary:', cart);
    alert('Thank you for your donations!');
    setCart([]);
  };
  

  return (
    <div className='container'>
      <AppBar />
      <h1 className='title'>GiveYourBest</h1>
      <p className='description'>
        Your donation helps us bring meaningful change. Every little bit counts.
      </p>

      <form className='form'  onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="Your Name"
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
          className='input'
          required
        />

        <select
          value={productType}
          onChange={(e) => setProductType(e.target.value)}
          className='select'
          required
        >
          <option value="Money" >Money</option>
          <option value="Dress">Dress</option>
          <option value="Food">Food</option>
        </select>

        {productType === 'Money ₹'  &&(<input type="number" placeholder="Donation Amount (₹)" value={amount} onChange={(e) => setAmount(e.target.value)} className='input' required min="50"/>)}
        
        {productType !== 'Money ₹' && (
          <input
            type="text"
            placeholder="Delivery Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
           className='input'
            required
          />
        )}

        <button type="button" onClick={handleAddToCart} className='button'>
          Add to Cart
        </button>
      </form>

      {cart.length > 0 && (
        <div className='carsSection'>
          <h2 className='cardTitle'>Your Donation Cart</h2>
          <ul className='cardList'>
            {cart.map((item, index) => (
              <li key={index} className='cardItem'>
                {item.productType} {item.amount} {item.address && ` | Address: ${item.address}`}
              </li>
            ))}
          </ul>
          <button onClick={handleSubmitDonation} className='button'>
            Submit All Donations
          </button>
        </div>
      )}
    </div>
  );
};


const AppBar = () => {
  const navigate = useNavigate();
        const handleHome = () =>{
            navigate("/home");
        }
        const handleAbout = () =>{
          navigate("/about");
      }
      const handleContact = () =>{
        navigate("/contact");
    }
  return(
  <div className='appBar'>
    <h2 className='logo'>giveyourbest</h2>
    <nav className='navLinks'>
      <a href="#home" className='navLink' onClick={handleHome}>Home</a>
      <a href="#about" className='navLink' onClick={handleAbout}>About</a>
      <a href="#contact" className='navLink' onClick={handleContact}>Contact</a>
    </nav>
  </div>
  );
};

export default MainPage;
