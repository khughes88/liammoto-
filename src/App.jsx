import React, { useState, useEffect } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Reviews from './components/Reviews'
import Merchandise from './components/Merchandise'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <Reviews />
      <Merchandise />
      <Footer />
    </div>
  )
}

export default App
