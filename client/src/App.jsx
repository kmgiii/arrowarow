import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Basics from './pages/Basics';
import Builds from './pages/Builds';
import Items from './pages/Items';
import Tips from './pages/Tips';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/basics" element={<Basics />} />
            <Route path="/builds" element={<Builds />} />
            <Route path="/items" element={<Items />} />
            <Route path="/tips" element={<Tips />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
