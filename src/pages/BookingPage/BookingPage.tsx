import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import { useGetOccupiedTablesQuery, useCreateBookingMutation } from '../../store/api/apiSlice'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Group_2 from '../../components/Group_2/Group_2'
import TableOrderPanel from '../../components/TableOrderPanel/TableOrderPanel'
import { getAllMenuItems } from '../../utils/menuData'
import { getMinGuestsForTable, validateGuestsForTable } from '../../utils/bookingUtils'
import './BookingPage.css'

interface BookingFormData {
  date: string
  time: string
  guests: number
  phone: string
  notes: string
}

interface Table {
  id: number
  left: number
  top: number
  width: number
  height: number
  seats: number
  shape: 'circle' | 'rect'
  chairPositions: Array<{ left: number; top: number }>
}

const TABLES: Table[] = [
  {
    id: 1,
    left: 459,
    top: 58,
    width: 153,
    height: 153,
    seats: 6,
    shape: 'circle',
    chairPositions: [
      { left: 468, top: 178 },
      { left: 468, top: 58 },
      { left: 552, top: 17 },
      { left: 552, top: 219 },
      { left: 635, top: 58 },
      { left: 635, top: 178 },
    ],
  },
  {
    id: 2,
    left: 459,
    top: 609,
    width: 153,
    height: 153,
    seats: 6,
    shape: 'circle',
    chairPositions: [
      { left: 468, top: 729 },
      { left: 468, top: 609 },
      { left: 552, top: 568 },
      { left: 552, top: 770 },
      { left: 635, top: 609 },
      { left: 635, top: 729 },
    ],
  },
  {
    id: 3,
    left: 735,
    top: 454,
    width: 131,
    height: 131,
    seats: 4,
    shape: 'circle',
    chairPositions: [
      { left: 751, top: 438 },
      { left: 882, top: 438 },
      { left: 751, top: 568 },
      { left: 882, top: 568 },
      { left: 751, top: 349 },
      { left: 882, top: 349 },
    ],
  },
  {
    id: 4,
    left: 735,
    top: 235,
    width: 131,
    height: 131,
    seats: 4,
    shape: 'circle',
    chairPositions: [
      { left: 751, top: 219 },
      { left: 882, top: 219 },
      { left: 751, top: 349 },
      { left: 882, top: 349 },
      { left: 751, top: 438 },
      { left: 882, top: 438 },
    ],
  },
  {
    id: 5,
    left: 964,
    top: 40,
    width: 88,
    height: 143,
    seats: 2,
    shape: 'rect',
    chairPositions: [
      { left: 1024, top: 0 },
      { left: 1024, top: 192 },
    ],
  },
  {
    id: 6,
    left: 964,
    top: 619,
    width: 88,
    height: 143,
    seats: 2,
    shape: 'rect',
    chairPositions: [
      { left: 1024, top: 578 },
      { left: 1024, top: 770 },
    ],
  },
  {
    id: 7,
    left: 1176,
    top: 619,
    width: 88,
    height: 143,
    seats: 2,
    shape: 'rect',
    chairPositions: [
      { left: 1236, top: 578 },
      { left: 1236, top: 770 },
    ],
  },
  {
    id: 8,
    left: 1176,
    top: 40,
    width: 88,
    height: 143,
    seats: 2,
    shape: 'rect',
    chairPositions: [
      { left: 1236, top: 0 },
      { left: 1236, top: 192 },
    ],
  },
  {
    id: 10,
    left: 1329,
    top: 169,
    width: 131,
    height: 131,
    seats: 4,
    shape: 'circle',
    chairPositions: [
      { left: 1345, top: 153 },
      { left: 1476, top: 153 },
      { left: 1345, top: 283 },
      { left: 1476, top: 283 },
      { left: 1345, top: 515 },
      { left: 1476, top: 515 },
    ],
  },
  {
    id: 11,
    left: 1408,
    top: 354,
    width: 131,
    height: 131,
    seats: 4,
    shape: 'circle',
    chairPositions: [
      { left: 1424, top: 338 },
      { left: 1555, top: 338 },
      { left: 1424, top: 468 },
      { left: 1555, top: 468 },
      { left: 1345, top: 515 },
      { left: 1476, top: 515 },
    ],
  },
  {
    id: 12,
    left: 1329,
    top: 531,
    width: 131,
    height: 131,
    seats: 4,
    shape: 'circle',
    chairPositions: [
      { left: 1345, top: 515 },
      { left: 1476, top: 515 },
      { left: 1345, top: 645 },
      { left: 1476, top: 645 },
      { left: 1345, top: 153 },
      { left: 1476, top: 153 },
    ],
  },
]

const BookingPage = () => {
  const { isAuthenticated } = useAppSelector((state) => state.auth)
  const navigate = useNavigate()
  const [selectedTable, setSelectedTable] = useState<number | null>(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [isOrderPanelOpen, setIsOrderPanelOpen] = useState(false)
  const [seatOrders, setSeatOrders] = useState<Array<{
    seatNumber: number
    guest: { name: string; phone: string }
    dishes: Array<{ menuItemId: string; quantity: number; excludedIngredients: string[] }>
  }>>([])
  const [formData, setFormData] = useState<BookingFormData>({
    date: '',
    time: '',
    guests: 1,
    phone: '',
    notes: '',
  })

  const { data: occupiedData, refetch: refetchOccupied } = useGetOccupiedTablesQuery()
  const bookedTables = occupiedData?.tableIds || []
  const [createBooking, { isLoading: loading }] = useCreateBookingMutation()

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login')
      return
    }
  }, [isAuthenticated, navigate])

  const handleTableClick = (tableId: number) => {
    if (!bookedTables.includes(tableId)) {
      setSelectedTable(tableId)
      setIsOrderPanelOpen(true)
      setError('')
      setSuccess(false)
      
      // Установить минимальное количество гостей для выбранного стола
      const tableData = TABLES.find(t => t.id === tableId)
      if (tableData) {
        const minGuests = getMinGuestsForTable(tableData.seats)
        setFormData((prev) => ({
          ...prev,
          guests: Math.max(prev.guests, minGuests)
        }))
      }
    }
  }

  const handleOrderPanelClose = () => {
    setIsOrderPanelOpen(false)
  }

  const handleOrderConfirm = (orders: Array<{
    seatNumber: number
    guest: { name: string; phone: string }
    dishes: Array<{ menuItemId: string; quantity: number; excludedIngredients: string[] }>
  }>) => {
    setSeatOrders(orders)
    setIsOrderPanelOpen(false)
  }

  const getTableColor = (tableId: number): string => {
    if (bookedTables.includes(tableId)) {
      return '#666666'
    }
    if (selectedTable === tableId) {
      return '#A9824E'
    }
    return '#D9D9D9'
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || 1 : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess(false)

    if (!selectedTable) {
      setError('Пожалуйста, выберите стол')
      return
    }

    if (!formData.date || !formData.time) {
      setError('Пожалуйста, укажите дату и время')
      return
    }

    // Валидация количества гостей для выбранного стола
    if (selectedTableData) {
      const validation = validateGuestsForTable(formData.guests, selectedTableData.seats)
      if (!validation.valid) {
        setError(validation.error || 'Неверное количество гостей')
        return
      }
    }

    try {
      await createBooking({
        tableId: selectedTable,
        orders: seatOrders,
        ...formData,
      }).unwrap()

      setError('')
      setSuccess(true)
      setSelectedTable(null)
      setSeatOrders([])
      setIsOrderPanelOpen(false)
      setFormData({
        date: '',
        time: '',
        guests: 1,
        phone: '',
        notes: '',
      })
      
      refetchOccupied()
      
      setTimeout(() => {
        setSuccess(false)
        navigate('/profile')
      }, 2000)
    } catch (err: unknown) {
      const error = err as { data?: { error?: string }; message?: string };
      setError(error.data?.error || error.message || 'Ошибка при бронировании')
      setSuccess(false)
    }
  }

  const selectedTableData = selectedTable ? TABLES.find(t => t.id === selectedTable) : null
  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="app">
      <main>
        <section className="booking-page">
          <Header />
          <div className="booking-page__container booking-page__container--full-width">
            <h1 className="booking-page__title">Бронирование стола</h1>
            <p className="booking-page__subtitle">
              Выберите свободный стол на плане ресторана
            </p>

            <div className="booking-plan booking-plan--full-width">
              <div className="booking-plan__container booking-plan__container--centered">
                <Group_2
                  selectedTable={selectedTable}
                  bookedTables={bookedTables}
                  onTableClick={handleTableClick}
                />
              </div>

              <div className="booking-plan__legend">
                <div className="booking-plan__legend-item">
                  <div className="booking-plan__legend-color booking-plan__legend-color--free"></div>
                  <span>Свободные столы</span>
                </div>
                <div className="booking-plan__legend-item">
                  <div className="booking-plan__legend-color booking-plan__legend-color--selected"></div>
                  <span>Выбранный стол</span>
                </div>
                <div className="booking-plan__legend-item">
                  <div className="booking-plan__legend-color booking-plan__legend-color--booked"></div>
                  <span>Занятые столы</span>
                </div>
              </div>
            </div>

            {selectedTable && isOrderPanelOpen && (
              <TableOrderPanel
                tableId={selectedTable}
                tableSeats={selectedTableData?.seats || 2}
                tableShape={selectedTableData?.shape || 'circle'}
                onClose={handleOrderPanelClose}
                onConfirm={handleOrderConfirm}
              />
            )}

            {selectedTable && !isOrderPanelOpen && (
              <div className="booking-page__form-wrapper">
                <h2 className="booking-page__form-title">
                  Бронирование стола №{selectedTable}
                  {selectedTableData && ` (${selectedTableData.seats} мест)`}
                </h2>

                {error && <div className="booking-page__error">{error}</div>}
                {success && (
                  <div className="booking-page__success">
                    Стол успешно забронирован!
                  </div>
                )}

                <form className="booking-page__form" onSubmit={handleSubmit}>
                  <div className="booking-page__form-row">
                    <div className="booking-page__field">
                      <label htmlFor="date" className="booking-page__label">
                        Дата
                      </label>
                      <input
                        id="date"
                        type="date"
                        name="date"
                        className="booking-page__input"
                        value={formData.date}
                        onChange={handleInputChange}
                        min={today}
                        required
                      />
                    </div>

                    <div className="booking-page__field">
                      <label htmlFor="time" className="booking-page__label">
                        Время
                      </label>
                      <input
                        id="time"
                        type="time"
                        name="time"
                        className="booking-page__input"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="booking-page__field">
                      <label htmlFor="guests" className="booking-page__label">
                        Количество гостей
                        {selectedTableData && (
                          <span className="booking-page__label-hint">
                            {' '}(мин. {getMinGuestsForTable(selectedTableData.seats)}, макс. {selectedTableData.seats})
                          </span>
                        )}
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        className="booking-page__input"
                        value={formData.guests}
                        onChange={handleInputChange}
                        required
                        disabled={!selectedTableData}
                      >
                        {selectedTableData ? (() => {
                          const minGuests = getMinGuestsForTable(selectedTableData.seats)
                          const maxGuests = selectedTableData.seats
                          return Array.from({ length: maxGuests - minGuests + 1 }, (_, i) => {
                            const num = minGuests + i
                            return (
                              <option key={num} value={num}>
                                {num}
                              </option>
                            )
                          })
                        })() : (
                          <option value={1}>Выберите стол</option>
                        )}
                      </select>
                    </div>
                  </div>

                  <div className="booking-page__field">
                    <label htmlFor="phone" className="booking-page__label">
                      Телефон
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      className="booking-page__input"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+7 (999) 999-99-99"
                      required
                    />
                  </div>

                  {seatOrders.length > 0 && seatOrders.some(order => order.dishes.length > 0) && (
                    <div className="booking-page__orders-summary">
                      <h3 className="booking-page__orders-title">Заказы гостей:</h3>
                        {seatOrders
                        .filter(order => order.dishes.length > 0)
                        .map(order => {
                          const menuItems = getAllMenuItems()
                          return (
                            <div key={order.seatNumber} className="booking-page__order-item">
                              <div className="booking-page__order-header">
                                <span className="booking-page__order-guest">
                                  {order.guest.name || `Гость ${order.seatNumber}`}
                                  {order.guest.phone && ` • ${order.guest.phone}`}
                                </span>
                              </div>
                              <div className="booking-page__order-dishes">
                                {order.dishes.map(dish => {
                                  const menuItem = menuItems.find(item => item.id === dish.menuItemId)
                                  if (!menuItem) return null
                                  return (
                                    <div key={dish.menuItemId} className="booking-page__order-dish">
                                      <span className="booking-page__order-dish-name">
                                        {menuItem.name} × {dish.quantity}
                                      </span>
                                      {dish.excludedIngredients.length > 0 && (
                                        <span className="booking-page__order-dish-excluded">
                                          (Без: {dish.excludedIngredients.join(', ')})
                                        </span>
                                      )}
                                    </div>
                                  )
                                })}
                              </div>
                            </div>
                          )
                        })}
                    </div>
                  )}

                  <div className="booking-page__field">
                    <label htmlFor="notes" className="booking-page__label">
                      Дополнительные пожелания (необязательно)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      className="booking-page__input booking-page__input--textarea"
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder="Особые пожелания, аллергии и т.д."
                      rows={4}
                    />
                  </div>

                  <button
                    type="submit"
                    className="booking-page__button"
                    disabled={loading}
                  >
                    {loading ? 'Бронирование...' : 'Забронировать стол'}
                  </button>

                  <button
                    type="button"
                    className="booking-page__button booking-page__button--cancel"
                    onClick={() => {
                      setSelectedTable(null)
                      setError('')
                      setSuccess(false)
                    }}
                  >
                    Отмена
                  </button>
                </form>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default BookingPage
