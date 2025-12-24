import React from 'react'
import type { Booking } from '../../store/api/apiSlice'
import { getUpcomingBookingsCount, getTotalDishesCount, getCompletedBookingsCount } from '../../utils/bookingUtils'
import './ProfileStats.css'

interface ProfileStatsProps {
  bookings: Booking[]
}

const ProfileStats: React.FC<ProfileStatsProps> = ({ bookings }) => {
  const totalBookings = bookings.length
  const upcomingBookings = getUpcomingBookingsCount(bookings)
  const totalDishes = getTotalDishesCount(bookings)
  const completedBookings = getCompletedBookingsCount(bookings)

  return (
    <div className="profile-page__stats">
      <div className="profile-page__stat-card">
        <div className="profile-page__stat-value">{totalBookings}</div>
        <div className="profile-page__stat-label">Всего бронирований</div>
      </div>
      <div className="profile-page__stat-card">
        <div className="profile-page__stat-value">{upcomingBookings}</div>
        <div className="profile-page__stat-label">Предстоящие</div>
      </div>
      <div className="profile-page__stat-card">
        <div className="profile-page__stat-value">{totalDishes}</div>
        <div className="profile-page__stat-label">Заказано блюд</div>
      </div>
      <div className="profile-page__stat-card">
        <div className="profile-page__stat-value">{completedBookings}</div>
        <div className="profile-page__stat-label">Завершено</div>
      </div>
    </div>
  )
}

export default ProfileStats


