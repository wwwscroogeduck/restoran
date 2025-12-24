import React from 'react'
import { useNavigate } from 'react-router-dom'
import type { FavoriteDish } from '../../store/api/apiSlice'
import FavoriteDishCard from '../FavoriteDishCard/FavoriteDishCard'
import './FavoritesList.css'

interface FavoritesListProps {
  favoriteDishes: FavoriteDish[]
  loading: boolean
}

const FavoritesList: React.FC<FavoritesListProps> = ({ favoriteDishes, loading }) => {
  const navigate = useNavigate()

  if (loading) {
    return <div className="profile-page__loading">Загрузка...</div>
  }

  if (favoriteDishes.length === 0) {
    return (
      <div className="profile-page__no-favorites">
        <p>У вас пока нет избранных блюд</p>
        <button
          onClick={() => navigate("/menu")}
          className="profile-page__button profile-page__button--primary"
        >
          Посмотреть меню
        </button>
      </div>
    )
  }

  return (
    <div className="profile-page__favorites-grid">
      {favoriteDishes.map((dish) => (
        <FavoriteDishCard key={dish.id} dish={dish} />
      ))}
    </div>
  )
}

export default FavoritesList


