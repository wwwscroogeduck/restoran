import React from 'react'
import { useNavigate } from 'react-router-dom'
import type { Booking } from '../../store/api/apiSlice'
import BookingCard from '../BookingCard/BookingCard'
import './BookingsList.css'

interface BookingsListProps {
  bookings: Booking[]
  loading: boolean
  onViewBooking: (booking: Booking) => void
  onCancelBooking: (bookingId: number) => void
}

const BookingsList: React.FC<BookingsListProps> = ({ 
  bookings, 
  loading, 
  onViewBooking, 
  onCancelBooking 
}) => {
  const navigate = useNavigate()

  if (loading) {
    return <div className="profile-page__loading">Загрузка...</div>
  }

  if (bookings.length === 0) {
    return (
      <div className="profile-page__no-bookings">
        <p>У вас пока нет бронирований</p>
        <button
          onClick={() => navigate("/booking")}
          className="profile-page__button profile-page__button--primary"
        >
          Забронировать стол
        </button>
      </div>
    )
  }

  return (
    <div className="profile-page__bookings">
      {bookings.map((booking) => (
        <BookingCard
          key={booking.id}
          booking={booking}
          onView={onViewBooking}
          onCancel={onCancelBooking}
        />
      ))}
    </div>
  )
}

export default BookingsList


