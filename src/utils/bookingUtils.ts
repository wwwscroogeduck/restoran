import type { Booking, SeatOrder, OrderDish } from '../store/api/apiSlice'

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("ru-RU", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
};

export const parseOrders = (ordersJson: string | null): SeatOrder[] => {
  if (!ordersJson) return [];
  try {
    return JSON.parse(ordersJson);
  } catch {
    return [];
  }
};

export const isPastBooking = (booking: Booking): boolean => {
  const bookingDate = new Date(booking.date + "T" + booking.time);
  return bookingDate < new Date();
};

export const getTotalDishesCount = (bookings: Booking[]): number => {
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
  return totalDishes;
};

export const getUpcomingBookingsCount = (bookings: Booking[]): number => {
  let upcomingBookings = 0;
  for (let i = 0; i < bookings.length; i++) {
    const bookingDate = new Date(bookings[i].date + "T" + bookings[i].time);
    if (bookingDate >= new Date()) {
      upcomingBookings++;
    }
  }
  return upcomingBookings;
};

export const getCompletedBookingsCount = (bookings: Booking[]): number => {
  let completedBookings = 0;
  for (let i = 0; i < bookings.length; i++) {
    if (isPastBooking(bookings[i])) {
      completedBookings++;
    }
  }
  return completedBookings;
};

export const getBookingDishesCount = (orders: SeatOrder[]): number => {
  return orders.reduce(
    (sum: number, seatOrder: SeatOrder) =>
      sum +
      (seatOrder.dishes?.reduce(
        (dishSum: number, dish: OrderDish) =>
          dishSum + dish.quantity,
        0
      ) || 0),
    0
  );
};

export const getGuestName = (seatOrder: SeatOrder): string => {
  return seatOrder.guest?.name || `Место ${seatOrder.seatNumber}`;
};

export const getMinGuestsForTable = (tableSeats: number): number => {
  if (tableSeats === 4) {
    return 2;
  } else if (tableSeats === 6) {
    return 3;
  }
  return 1;
};

export const validateGuestsForTable = (guests: number, tableSeats: number): { valid: boolean; error?: string } => {
  const minGuests = getMinGuestsForTable(tableSeats);
  if (guests < minGuests) {
    return {
      valid: false,
      error: `Минимальное количество гостей для стола на ${tableSeats} мест: ${minGuests}`
    };
  }
  if (guests > tableSeats) {
    return {
      valid: false,
      error: `Максимальное количество гостей для стола на ${tableSeats} мест: ${tableSeats}`
    };
  }
  return { valid: true };
};
