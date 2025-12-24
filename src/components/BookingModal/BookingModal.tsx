import React from 'react'
import type { Booking, SeatOrder, OrderDish } from '../../store/api/apiSlice'
import { formatDate, parseOrders, isPastBooking, getGuestName } from '../../utils/bookingUtils'
import './BookingModal.css'

interface BookingModalProps {
  booking: Booking
  isCancelling: boolean
  onClose: () => void
  onCancel: (bookingId: number) => void
}

const BookingModal: React.FC<BookingModalProps> = ({ 
  booking, 
  isCancelling, 
  onClose, 
  onCancel 
}) => {
  const orders = parseOrders(booking.orders)
  const past = isPastBooking(booking)

  const getCancelModalButtonText = (isCancelling: boolean) => {
    return isCancelling ? "Отмена..." : "Отменить бронирование"
  }

  const renderModalOrders = () => {
    if (orders.length === 0) {
      return null
    }

    return (
      <div className="profile-page__modal-orders">
        <h3 className="profile-page__modal-orders-title">
          Заказы блюд:
        </h3>
        {orders.map((seatOrder: SeatOrder, index: number) => (
          <div key={index} className="profile-page__modal-order-item">
            <div className="profile-page__modal-order-guest">
              {getGuestName(seatOrder)}
            </div>
            {seatOrder.dishes && seatOrder.dishes.length > 0 && (
              <div>
                {seatOrder.dishes.map((dish: OrderDish, dishIndex: number) => (
                  <div key={dishIndex} className="profile-page__modal-order-dish">
                    Блюдо #{dishIndex + 1} × {dish.quantity}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div
      className="profile-page__modal-overlay"
      onClick={onClose}
    >
      <div
        className="profile-page__modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="profile-page__modal-header">
          <h2 className="profile-page__modal-title">
            Бронирование стола №{booking.table_id}
          </h2>
          <button
            className="profile-page__modal-close"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <div className="profile-page__modal-content">
          <div className="profile-page__modal-info-row">
            <span className="profile-page__modal-label">Дата и время:</span>
            <span className="profile-page__modal-value">
              {formatDate(booking.date)} в {booking.time}
            </span>
          </div>
          <div className="profile-page__modal-info-row">
            <span className="profile-page__modal-label">Количество гостей:</span>
            <span className="profile-page__modal-value">{booking.guests}</span>
          </div>
          {booking.phone && (
            <div className="profile-page__modal-info-row">
              <span className="profile-page__modal-label">Телефон:</span>
              <span className="profile-page__modal-value">{booking.phone}</span>
            </div>
          )}
          {booking.notes && (
            <div className="profile-page__modal-info-row">
              <span className="profile-page__modal-label">Примечания:</span>
              <span className="profile-page__modal-value">{booking.notes}</span>
            </div>
          )}
          {renderModalOrders()}
        </div>
        <div className="profile-page__modal-actions">
          {!past && (
            <button
              onClick={() => onCancel(booking.id)}
              disabled={isCancelling}
              className="profile-page__button profile-page__button--danger profile-page__button--flex"
            >
              {getCancelModalButtonText(isCancelling)}
            </button>
          )}
          <button
            onClick={onClose}
            className="profile-page__button profile-page__button--secondary profile-page__button--flex"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingModal


