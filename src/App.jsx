import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import Home from './Pages/Home'
import Member1 from './Pages/Member1/member1'
import Member2 from './Pages/Member2/member2'
import Member3 from './Pages/Member3/member3'
import Member4 from './Pages/Member4/member4'
import Member5 from './Pages/Member5/member5'
import Member6 from './Pages/Member6/member6'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Member1 />} />
        <Route path="/events" element={<Member2 />} />
        <Route path="/quiz" element={<Member3 />} />
        <Route path="/achievements" element={<Member4 />} />
        <Route path="/analytics" element={<Member5 />} />
        <Route path="/news" element={<Member6 />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App