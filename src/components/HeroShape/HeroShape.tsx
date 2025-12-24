import heroBackground from '../../assets/images/Subtract.png'
import './HeroShape.css'

const HeroShape = () => {
  return (
    <div className="hero__shape">
      {/* Фоновое изображение */}
      <img 
        src={heroBackground} 
        alt="Restaurant background" 
        className="hero__shape-background"
      />
      
    </div>
  )
}

export default HeroShape
