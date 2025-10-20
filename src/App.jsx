// import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";  
import 'react-toastify/dist/ReactToastify.css';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WorkoutSessions from "./components/WorkoutSessions";
import Gallery from "./components/Gallery";
import Pricing from "./components/Pricing";
import Contact from "./components/Contact";
import BMICalculator from "./components/BMICalculator";
import Signup from "./components/Signup";
import Profile from "./components/profile";
import Home from "./components/Home";
import Footer from "./Footer";
const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route 
          path="/" 
          element={
            <>
              <Home />
              <Hero />
              <WorkoutSessions />
              <Gallery />
              <Pricing />
              <div id="bmi-calculator"></div>
               <BMICalculator />
              <Footer />
            </>
          } 
        />
        <Route path="/contact" element={<Contact />}/>
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <ToastContainer theme="dark" position="top-center" />
    </Router>
  );
};

export default App;             
