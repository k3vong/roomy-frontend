import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import RoomyLanding from './LandingPage/RoomyLanding';
import Login from './Login/Login';
import Dashboard from './Dashboard/Dashboard';
import SignUp from './SignUp/Signup';
// import Register from './Register'; // if you have one
// import Search from './Search'; // example destination after login

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RoomyLanding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/search" element={<Dashboard />} />
        <Route path="/register" element={<SignUp />} />
        {/* <Route path="/register" element={<Register />} /> */}
        {/* <Route path="/search" element={<Search />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
