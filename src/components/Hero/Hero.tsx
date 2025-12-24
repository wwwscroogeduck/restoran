import { useNavigate } from 'react-router-dom'
import Header from '../Header/Header'
import HeroShape from '../HeroShape/HeroShape'
import './Hero.css'

const Hero = () => {
  const navigate = useNavigate()

  const handleBookingClick = () => {
    navigate('/booking')
  }

  return (
    <section className="hero" id="home">
      <Header />
      <div className="hero__background">
        <HeroShape />
      </div>
      
      <div className="hero__content">
        <div className="hero__text-box">
          <p className="hero__description">
            Наш ресторан — это место, где каждый гость чувствует себя особенным. 
            Ароматы свежеприготовленных блюд, уютная атмосфера и меню, полное 
            разнообразия — всё создано для того, чтобы каждый визит стал маленьким 
            праздником.
          </p>
        </div>
        
        <button className="hero__button" onClick={handleBookingClick}>
          Забронировать
        </button>
        
        <h1 className="hero__title">La Bella Notte</h1>
      </div>
    </section>
  )
}

export default Hero
