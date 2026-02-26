import React, { useEffect } from 'react';
import "./styles/App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";

import BMICalculator from "./components/BMICalculator";
import Trainers from "./components/Trainers";
import Membership from "./components/Membership";
import Footer from "./components/Footer";



function App() {
  useEffect(() => {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    window.onmousemove = (e) => {
      cursor.style.left = e.pageX + 'px';
      cursor.style.top = e.pageY + 'px';
    };
  }, []);

  return (
    <div className="App">
           <Navbar />
      <Hero />
      <Services />
      
      <BMICalculator />
      <Trainers />
      <Membership />
      <Footer />
    </div>
  );
}



export default App;
