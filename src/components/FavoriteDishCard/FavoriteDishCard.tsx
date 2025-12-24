import React from 'react'
import { useNavigate } from 'react-router-dom'
import type { FavoriteDish } from '../../store/api/apiSlice'
import { getMenuItemImage } from '../../utils/getMenuItemImage'
import { dishPizza } from '../../utils/menuImages'
import './FavoriteDishCard.css'

interface FavoriteDishCardProps {
  dish: FavoriteDish
}

const FavoriteDishCard: React.FC<FavoriteDishCardProps> = ({ dish }) => {
  const navigate = useNavigate()
  const dishImage = getMenuItemImage(dish.id) || dishPizza

  const handleClick = () => {
    navigate(`/dish/${dish.id}`)
  }

  return (
    <div
      className="profile-page__favorite-item"
      onClick={handleClick}
    >
      {dishImage && (
        <div className="profile-page__favorite-image-wrapper">
          <img
            src={dishImage}
            alt={dish.name}
            className="profile-page__favorite-image"
          />
        </div>
      )}
      <div className="profile-page__favorite-content">
        <h3 className="profile-page__favorite-name">{dish.name}</h3>
        <p className="profile-page__favorite-description">{dish.description}</p>
        <div className="profile-page__favorite-meta">
          <span className="profile-page__favorite-weight">{dish.weight}</span>
          <span className="profile-page__favorite-price">{dish.price} ₽</span>
        </div>
      </div>
    </div>
  )
}

export default FavoriteDishCard


