import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { AnimatePresence } from "framer-motion";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Logging from './pages/Logging';
import Profile from"./components/profile";

function App() {
  const [Openprofiles,setOpenprofiles]=useState(false);
  const toggleshowprofiles = () =>setOpenprofiles(prev=>!prev);
  useEffect(()=>{
    if(Openprofiles){
      document.body.style.overflow="hidden";
    }else{
      document.body.style.overflow="";
    }
    return () =>{
      document.body.style.overflow="";
    };
  },[Openprofiles]);
  return (
    <Router>
      <Header onProfilClick={()=>setOpenprofiles(!Openprofiles)}/>
      <AnimatePresence>
        {Openprofiles&&(
          <Profile key="profile-overlay" onClose={()=>setOpenprofiles(false)}/>
        )}
      </AnimatePresence>
      
      <main style={{ minHeight: '80vh', padding: '20px' }}>
         {/* Contenu qui change selon la page (sans rechargement) */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/logging" element={<Logging />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
