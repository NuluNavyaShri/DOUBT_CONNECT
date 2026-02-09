import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import SignupPage from './components/SignupPage';
import HomePage from './components/HomePage';
import ThreadCreate from './components/ThreadCreate';
import ProfilePage from './components/ProfilePage';
import CommentSection from './components/CommentSection';

const App = () => {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/create-thread" element={<ThreadCreate />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/thread/:id" element={<CommentSection />} />
      </Routes>
    </Router>
  );
};

export default App;
