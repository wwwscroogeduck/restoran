import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store/hooks";
import { logout } from "../../store/slices/authSlice";
import { useGetUserBookingsQuery, useCancelBookingMutation, useGetFavoritesQuery } from "../../store/api/apiSlice";
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import ProfileStats from '../../components/ProfileStats/ProfileStats';
import BookingsList from '../../components/BookingsList/BookingsList';
import FavoritesList from '../../components/FavoritesList/FavoritesList';
import BookingModal from '../../components/BookingModal/BookingModal';
import CancelConfirmModal from '../../components/CancelConfirmModal/CancelConfirmModal';
import './ProfilePage.css';
import type { Booking } from '../../store/api/apiSlice';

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

  const handleViewBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setShowBookingModal(true);
  };

  const handleCloseBookingModal = () => {
    setShowBookingModal(false);
    setSelectedBooking(null);
  };

  const handleCancelClick = (bookingId: number) => {
    setBookingToCancel(bookingId);
    setShowBookingModal(false);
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
      setSelectedBooking(null);
      setBookingToCancel(null);
      refetchBookings();
    } catch (error: unknown) {
      const err = error as { data?: { error?: string }; message?: string };
      alert(err.data?.error || err.message || "Ошибка при отмене бронирования");
      setShowCancelConfirm(false);
      setBookingToCancel(null);
    }
  };

  const handleCancelCancel = () => {
    setShowCancelConfirm(false);
    setBookingToCancel(null);
  };

  if (!user) {
    return null;
  }

  return (
    <div className="app">
      <Header />
      <main>
        <section className="profile-page">
          <div className="profile-page__container">
            <h1 className="profile-page__title">Личный кабинет</h1>
            <p className="profile-page__subtitle">Добро пожаловать, {user.name}!</p>

            <ProfileStats bookings={bookings} />

            <div className="profile-page__section">
              <h2 className="profile-page__section-title">Мои бронирования</h2>
              <BookingsList
                bookings={bookings}
                loading={loading}
                onViewBooking={handleViewBooking}
                onCancelBooking={handleCancelClick}
              />
            </div>

            <div className="profile-page__section">
              <h2 className="profile-page__section-title">Избранные блюда</h2>
              <FavoritesList
                favoriteDishes={favoriteDishes}
                loading={loadingFavorites}
              />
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
        <BookingModal
          booking={selectedBooking}
          isCancelling={cancelling}
          onClose={handleCloseBookingModal}
          onCancel={handleCancelClick}
        />
      )}

      {showCancelConfirm && (
        <CancelConfirmModal
          isCancelling={cancelling}
          onConfirm={handleCancelConfirm}
          onCancel={handleCancelCancel}
        />
      )}
    </div>
  );
};

export default ProfilePage;
