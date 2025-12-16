import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AvailableTrains from './pages/AvailableTrains';
import BookTrain from './pages/BookTrain';
import Confirmation from './pages/Confirmation';
import TicketDetails from './pages/TicketDetails';
import Help from './pages/Help';
import { Login, Signup } from './pages/Auth';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trains" element={<AvailableTrains />} />
            <Route path="/book/:trainId" element={<BookTrain />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/ticket" element={<TicketDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/help" element={<Help />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
