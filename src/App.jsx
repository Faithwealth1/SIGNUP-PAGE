import { useState } from 'react';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import './App.css';
import logo from './assets/logo.png'; 
function App() {
  const [phone, setPhone] = useState(); 

  return (
    <div className="container">
      <img src={logo} alt="Ask a Mechanic" className="logo" />
      <h1>Sign Up</h1>
      <form>
          <div className="form-group">
            <label>Full Name</label>
          <input type="text" placeholder="Full Name" />
          </div>
          <div className="form-group">
            <label>Email</label>
          <input type="email" placeholder="Email" />
        </div>
        <div className="form-group">
          <label>Enter Mobile Number</label>
          <PhoneInput
            placeholder="Enter Mobile Number"
            value={phone}
            onChange={setPhone}
            defaultCountry="US" // Defaults to USA with US flag
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="Password" />
        </div>
        <div className="checkbox">
          <input type="checkbox" defaultChecked /> I have read and agree to Terms of Service
        </div>
        <button type="submit">Next</button>
      </form>
    </div>
  );
}

export default App;