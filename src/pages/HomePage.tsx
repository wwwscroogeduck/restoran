import Hero from '../components/Hero/Hero'
import FeaturedDishes from '../components/FeaturedDishes/FeaturedDishes'
import Menu from '../components/Menu/Menu'
import Testimonials from '../components/Testimonials/Testimonials'
import Gallery from '../components/Gallery/Gallery'
import Footer from '../components/Footer/Footer'
import React from 'react';

const HomePage = () => {
  return (
    <div className="app">
      <main>
        <Hero />
        <Menu />
        <FeaturedDishes />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage

