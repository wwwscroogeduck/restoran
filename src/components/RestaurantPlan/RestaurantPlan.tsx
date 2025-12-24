import planImage from '../../assets/images/Group 2.png'
import './RestaurantPlan.css'

const RestaurantPlan = () => {
  return (
    <div className="restaurant-plan">
      <img 
        src={planImage} 
        alt="План ресторана" 
        className="restaurant-plan__image"
      />
    </div>
  )
}

export default RestaurantPlan
