import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:3001/api',
  prepareHeaders: (headers, { getState }) => {
    const token = localStorage.getItem('token')
    if (token) {
      headers.set('authorization', `Bearer ${token}`)
    }
    headers.set('Content-Type', 'application/json')
    return headers
  },
})

export interface User {
  id: number
  name: string
  email: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  id: number
  email: string
  name: string
  token: string
}

export interface Booking {
  id: number
  table_id: number
  date: string
  time: string
  guests: number
  phone: string
  notes: string
  orders: string | null
  created_at: string
}

export interface BookingRequest {
  tableId: number
  date: string
  time: string
  guests: number
  phone: string
  notes: string
  orders: Array<{
    seatNumber: number
    guest: { name: string; phone: string }
    dishes: Array<{ menuItemId: string; quantity: number; excludedIngredients: string[] }>
  }>
}

export interface FavoriteDish {
  id: string
  name: string
  category: string
  price: number
  weight: string
  description: string
  image?: string
}

export interface SeatOrder {
  seatNumber: number
  guest: {
    name: string
    phone: string
  }
  dishes: Array<{
    menuItemId: string
    quantity: number
    excludedIngredients: string[]
  }>
}

export interface OrderDish {
  menuItemId: string
  quantity: number
  excludedIngredients: string[]
}

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery,
  tagTypes: ['User', 'Booking', 'Favorite'],
  endpoints: (builder) => ({
    // Auth endpoints
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/login',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),
    register: builder.mutation<AuthResponse, RegisterRequest>({
      query: (userData) => ({
        url: '/register',
        method: 'POST',
        body: userData,
      }),
      invalidatesTags: ['User'],
    }),
    // Bookings endpoints
    getOccupiedTables: builder.query<{ tableIds: number[] }, void>({
      query: () => '/bookings/occupied',
      providesTags: ['Booking'],
    }),
    createBooking: builder.mutation<Booking, BookingRequest>({
      query: (booking) => ({
        url: '/bookings',
        method: 'POST',
        body: booking,
      }),
      invalidatesTags: ['Booking'],
    }),
    getUserBookings: builder.query<Booking[], number>({
      query: (userId) => `/bookings/user/${userId}`,
      providesTags: ['Booking'],
    }),
    cancelBooking: builder.mutation<void, number>({
      query: (bookingId) => ({
        url: `/bookings/${bookingId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Booking'],
    }),

    // Favorites endpoints
    getFavorites: builder.query<{ favorites: string[]; dishes: FavoriteDish[] }, number>({
      query: (userId) => `/users/${userId}/favorites`,
      providesTags: ['Favorite'],
    }),
    addFavorite: builder.mutation<void, { userId: number; dishId: string }>({
      query: ({ userId, dishId }) => ({
        url: `/users/${userId}/favorites`,
        method: 'POST',
        body: { dishId },
      }),
      invalidatesTags: ['Favorite'],
    }),
    removeFavorite: builder.mutation<void, { userId: number; dishId: string }>({
      query: ({ userId, dishId }) => ({
        url: `/users/${userId}/favorites/${dishId}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Favorite'],
    }),
  }),
})

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetOccupiedTablesQuery,
  useCreateBookingMutation,
  useGetUserBookingsQuery,
  useCancelBookingMutation,
  useGetFavoritesQuery,
  useAddFavoriteMutation,
  useRemoveFavoriteMutation,
} = apiSlice

