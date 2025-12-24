import React from 'react'
import type { Booking, SeatOrder } from '../../store/api/apiSlice'
import { formatDate, parseOrders, isPastBooking, getBookingDishesCount } from '../../utils/bookingUtils'
import './BookingCard.css'

interface BookingCardProps {
  booking: Booking
  onView: (booking: Booking) => void
  onCancel: (bookingId: number) => void
}

const BookingCard: React.FC<BookingCardProps> = ({ booking, onView, onCancel }) => {
  const orders = parseOrders(booking.orders)
  const past = isPastBooking(booking)
  const dishesCount = getBookingDishesCount(orders)

  const getBookingClassName = (isPast: boolean) => {
    return isPast 
      ? "profile-page__booking profile-page__booking--past" 
      : "profile-page__booking"
  }

  const getBookingStatusClassName = (isPast: boolean) => {
    return isPast 
      ? "profile-page__booking-status profile-page__booking-status--past" 
      : "profile-page__booking-status"
  }

  const getBookingStatusText = (isPast: boolean) => {
    return isPast ? "Завершено" : "Активное"
  }

  return (
    <div className={getBookingClassName(past)}>
      <div className="profile-page__booking-header">
        <div>
          <h3 className="profile-page__booking-title">
            Стол №{booking.table_id}
          </h3>
          <p className="profile-page__booking-date">
            {formatDate(booking.date)} в {booking.time}
          </p>
        </div>
        <span className={getBookingStatusClassName(past)}>
          {getBookingStatusText(past)}
        </span>
      </div>
      <div className="profile-page__booking-info">
        <div className="profile-page__booking-field">
          <span className="profile-page__booking-label">Гостей:</span>
          <span className="profile-page__booking-value">{booking.guests}</span>
        </div>
        {orders.length > 0 && (
          <div className="profile-page__booking-field">
            <span className="profile-page__booking-label">Блюд:</span>
            <span className="profile-page__booking-value">{dishesCount}</span>
          </div>
        )}
      </div>
      <div className="profile-page__booking-actions">
        <button
          onClick={() => onView(booking)}
          className="profile-page__button profile-page__button--secondary"
        >
          Подробнее
        </button>
        {!past && (
          <button
            onClick={() => onCancel(booking.id)}
            className="profile-page__button profile-page__button--danger"
          >
            Отменить
          </button>
        )}
      </div>
    </div>
  )
}

export default BookingCard


