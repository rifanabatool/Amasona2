import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignUp from './components/SignUp';
import Login from './components/Login';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Men from './components/Men';
import Women from './components/Women';
import Kids from './components/Kids';
import Cosmetics from './components/Cosmetics';
import Cart from './components/Cart';
import Payment3 from './components/Payment3';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
         <Route path="/navbar" element={<Navbar />} />
          <Route path="/men" element={<Men />} />
           <Route path="/women" element={<Women />} />
           <Route path="/kids" element={<Kids />} />
            <Route path="/cosmetics" element={<Cosmetics />} />
            <Route path="/cart" element={<Cart />} />
             <Route path="/payment" element={<Payment3/>}/>
      </Routes>
    </Router>
  );
}

export default App;
