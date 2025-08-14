import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MentalHealthLanding from '../pages/landing/home/Home';
import DoctorBooking from '../pages/booking/DocterBookin';
import Medical404Page from '../pages/404/Medical404Page';
const UserRoute = () => {
  return (
    <Router>
      <Routes>
        {/* Landing Page */}

         <Route path="/" element={<MentalHealthLanding />} />
           <Route path="/booking" element={<DoctorBooking />} />

      

        {/* 404 Page */}
        <Route path="*" element={<Medical404Page/>} />
      </Routes>
    </Router>
  )
}

export default UserRoute
