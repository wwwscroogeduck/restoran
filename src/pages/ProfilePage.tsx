import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../store/hooks";
import { logout } from "../store/slices/authSlice";
import { useGetUserBookingsQuery, useCancelBookingMutation, useGetFavoritesQuery } from "../store/api/apiSlice";
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';
import React from 'react';
import { getMenuItemImage } from '../utils/getMenuItemImage';
import { dishPizza } from '../utils/menuImages';
import '../styles/pages/ProfilePage.css';
import type { Booking } from '../store/api/apiSlice';

const ProfilePage = () => {
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);
  const [bookingToCancel, setBookingToCancel] = useState<number | null>(null);
  
  const { data: bookingsData, isLoading: loading, refetch: refetchBookings } = useGetUserBookingsQuery(user?.id || 0, { skip: !user?.id });
  const bookings = bookingsData || [];
  const { data: favoritesData, isLoading: loadingFavorites } = useGetFavoritesQuery(user?.id || 0, { skip: !user?.id });
  const favoriteDishes = favoritesData?.dishes || [];
  const [cancelBookingMutation, { isLoading: cancelling }] = useCancelBookingMutation();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (!user?.id) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        refetchBookings();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [user?.id, refetchBookings]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const parseOrders = (ordersJson: string | null) => {
    if (!ordersJson) return [];
    try {
      return JSON.parse(ordersJson);
    } catch {
      return [];
    }
  };

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowBookingModal(true);
  };

  const handleCancelClick = (bookingId: number) => {
    setBookingToCancel(bookingId);
    setShowCancelConfirm(true);
  };

  const handleCancelConfirm = async () => {
    if (!bookingToCancel) return;

    try {
      const bookingId = Number(bookingToCancel);
      if (isNaN(bookingId)) {
        alert("Неверный ID бронирования");
        return;
      }

      await cancelBookingMutation(bookingId).unwrap();
      setShowCancelConfirm(false);
      setShowBookingModal(false);
      setSelectedBooking(null);
      setBookingToCancel(null);
      refetchBookings();
    } catch (error: any) {
      alert(error.data?.error || "Ошибка при отмене бронирования");
      setShowCancelConfirm(false);
      setBookingToCancel(null);
    }
  };

  const handleCancelCancel = () => {
    setShowCancelConfirm(false);
    setBookingToCancel(null);
  };

  const isPastBooking = (booking: Booking) => {
    const bookingDate = new Date(booking.date + "T" + booking.time);
    return bookingDate < new Date();
  };

  if (!user) {
    return null;
  }

  const totalBookings = bookings.length;
  let upcomingBookings = 0;
  for (let i = 0; i < bookings.length; i++) {
    const bookingDate = new Date(bookings[i].date + "T" + bookings[i].time);
    if (bookingDate >= new Date()) {
      upcomingBookings++;
    }
  }

  let totalDishes = 0;
  for (let i = 0; i < bookings.length; i++) {
    const booking = bookings[i];
    const orders = parseOrders(booking.orders);
    for (let j = 0; j < orders.length; j++) {
      const order = orders[j];
      if (order.dishes) {
        for (let k = 0; k < order.dishes.length; k++) {
          totalDishes += order.dishes[k].quantity || 0;
        }
      }
    }
  }

  let completedBookings = 0;
  for (let i = 0; i < bookings.length; i++) {
    if (isPastBooking(bookings[i])) {
      completedBookings++;
    }
  }

  return (
    <div className="app">
      <Header />
      <main>
        <section className="profile-page">
          <div className="profile-page__container">
            <h1 className="profile-page__title">Личный кабинет</h1>
            <p className="profile-page__subtitle">Добро пожаловать, {user.name}!</p>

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

            <div className="profile-page__section">
              <h2 className="profile-page__section-title">Мои бронирования</h2>
              {loading ? (
                <div className="profile-page__loading">Загрузка...</div>
              ) : bookings.length === 0 ? (
                <div className="profile-page__no-bookings">
                  <p>У вас пока нет бронирований</p>
                  <button
                    onClick={() => navigate("/booking")}
                    className="profile-page__button profile-page__button--primary"
                  >
                    Забронировать стол
                  </button>
                </div>
              ) : (
                <div className="profile-page__bookings">
                  {bookings.map((booking: Booking) => {
                    const orders = parseOrders(booking.orders);
                    const past = isPastBooking(booking);
                    return (
                      <div
                        key={booking.id}
                        className={`profile-page__booking ${past ? "profile-page__booking--past" : ""}`}
                      >
                        <div className="profile-page__booking-header">
                          <div>
                            <h3 className="profile-page__booking-title">
                              Стол №{booking.table_id}
                            </h3>
                            <p className="profile-page__booking-date">
                              {formatDate(booking.date)} в {booking.time}
                            </p>
                          </div>
                          <span className={`profile-page__booking-status ${past ? "profile-page__booking-status--past" : ""}`}>
                            {past ? "Завершено" : "Активное"}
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
                              <span className="profile-page__booking-value">
                                {orders.reduce(
                                  (sum: number, seatOrder: any) =>
                                    sum +
                                    (seatOrder.dishes?.reduce(
                                      (dishSum: number, dish: any) =>
                                        dishSum + dish.quantity,
                                      0
                                    ) || 0),
                                  0
                                )}
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="profile-page__booking-actions">
                          <button
                            onClick={() => handleViewBooking(booking)}
                            className="profile-page__button profile-page__button--secondary"
                          >
                            Подробнее
                          </button>
                          {!past && (
                            <button
                              onClick={() => handleCancelClick(booking.id)}
                              className="profile-page__button profile-page__button--danger"
                            >
                              Отменить
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="profile-page__section">
              <h2 className="profile-page__section-title">Избранные блюда</h2>
              {loadingFavorites ? (
                <div className="profile-page__loading">Загрузка...</div>
              ) : favoriteDishes.length === 0 ? (
                <div className="profile-page__no-favorites">
                  <p>У вас пока нет избранных блюд</p>
                  <button
                    onClick={() => navigate("/menu")}
                    className="profile-page__button profile-page__button--primary"
                  >
                    Посмотреть меню
                  </button>
                </div>
              ) : (
                <div className="profile-page__favorites-grid">
                  {favoriteDishes.map((dish: any) => {
                    const dishImage = getMenuItemImage(dish.id) || dishPizza;
                    return (
                      <div
                        key={dish.id}
                        className="profile-page__favorite-item"
                        onClick={() => navigate(`/dish/${dish.id}`)}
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
                    );
                  })}
                </div>
              )}
            </div>

            <div className="profile-page__actions">
              <button
                onClick={() => navigate("/booking")}
                className="profile-page__button profile-page__button--primary"
              >
                Забронировать стол
              </button>
              <button
                onClick={handleLogout}
                className="profile-page__button profile-page__button--secondary"
              >
                Выйти
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      {showBookingModal && selectedBooking && (
        <div
          className="profile-page__modal-overlay"
          onClick={() => {
            setShowBookingModal(false);
            setSelectedBooking(null);
          }}
        >
          <div
            className="profile-page__modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="profile-page__modal-header">
              <h2 className="profile-page__modal-title">
                Бронирование стола №{selectedBooking.table_id}
              </h2>
              <button
                className="profile-page__modal-close"
                onClick={() => {
                  setShowBookingModal(false);
                  setSelectedBooking(null);
                }}
              >
                ×
              </button>
            </div>
            <div className="profile-page__modal-content">
              <div className="profile-page__modal-info-row">
                <span className="profile-page__modal-label">Дата и время:</span>
                <span className="profile-page__modal-value">
                  {formatDate(selectedBooking.date)} в {selectedBooking.time}
                </span>
              </div>
              <div className="profile-page__modal-info-row">
                <span className="profile-page__modal-label">Количество гостей:</span>
                <span className="profile-page__modal-value">{selectedBooking.guests}</span>
              </div>
              {selectedBooking.phone && (
                <div className="profile-page__modal-info-row">
                  <span className="profile-page__modal-label">Телефон:</span>
                  <span className="profile-page__modal-value">{selectedBooking.phone}</span>
                </div>
              )}
              {selectedBooking.notes && (
                <div className="profile-page__modal-info-row">
                  <span className="profile-page__modal-label">Примечания:</span>
                  <span className="profile-page__modal-value">{selectedBooking.notes}</span>
                </div>
              )}
              {(() => {
                const orders = parseOrders(selectedBooking.orders);
                if (orders.length > 0) {
                  return (
                    <div className="profile-page__modal-orders">
                      <h3 className="profile-page__modal-orders-title">
                        Заказы блюд:
                      </h3>
                      {orders.map((seatOrder: any, index: number) => (
                        <div key={index} className="profile-page__modal-order-item">
                          <div className="profile-page__modal-order-guest">
                            {seatOrder.guest?.name || `Место ${seatOrder.seatNumber}`}
                          </div>
                          {seatOrder.dishes && seatOrder.dishes.length > 0 && (
                            <div>
                              {seatOrder.dishes.map((dish: any, dishIndex: number) => (
                                <div key={dishIndex} className="profile-page__modal-order-dish">
                                  Блюдо #{dishIndex + 1} × {dish.quantity}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                }
                return null;
              })()}
            </div>
            <div className="profile-page__modal-actions">
              {!isPastBooking(selectedBooking) && (
                <button
                  onClick={() => handleCancelClick(selectedBooking.id)}
                  disabled={cancelling}
                  className="profile-page__button profile-page__button--danger profile-page__button--flex"
                >
                  {cancelling ? "Отмена..." : "Отменить бронирование"}
                </button>
              )}
              <button
                onClick={() => {
                  setShowBookingModal(false);
                  setSelectedBooking(null);
                }}
                className="profile-page__button profile-page__button--secondary profile-page__button--flex"
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}

      {showCancelConfirm && (
        <div
          className="profile-page__cancel-modal-overlay"
          onClick={handleCancelCancel}
        >
          <div
            className="profile-page__cancel-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="profile-page__cancel-modal-icon">⚠️</div>
            <h3 className="profile-page__cancel-modal-title">
              Отменить бронирование?
            </h3>
            <p className="profile-page__cancel-modal-text">
              Вы точно хотите отменить эту бронь? Это действие нельзя отменить.
            </p>
            <div className="profile-page__cancel-modal-actions">
              <button
                onClick={handleCancelCancel}
                disabled={cancelling}
                className="profile-page__button profile-page__button--secondary profile-page__button--flex"
              >
                Нет, оставить
              </button>
              <button
                onClick={handleCancelConfirm}
                disabled={cancelling}
                className="profile-page__button profile-page__button--danger profile-page__button--flex"
              >
                {cancelling ? "Отмена..." : "Да, отменить"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
