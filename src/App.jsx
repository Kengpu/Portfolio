import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar.jsx';
import Footer from './components/footer.jsx';
import Homepage from './pages/Homepage.jsx';
import Projectpage from './pages/Projectpage.jsx';
import Aboutpage from './pages/Aboutpage.jsx';
import Contactpage from './pages/Contactpage.jsx';
import './App.css'

function App() {
  return(
    <BrowserRouter>
     <Navbar />
     
     <Routes>
        <Route path = "/" element= {<Homepage />}/>
        <Route path = "/projects" element ={<Projectpage />} />
        <Route path = "/about"  element ={<Aboutpage />}/>
        <Route path = "/contact"  element ={<Contactpage />} />
     </Routes>

    <Footer />
    </BrowserRouter>
  );
}

export default App