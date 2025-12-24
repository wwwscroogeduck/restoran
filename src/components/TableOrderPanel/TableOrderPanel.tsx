import React, { useState, useEffect } from 'react'
import { useAppSelector } from '../../store/hooks'
import { useGetFavoritesQuery, SeatOrder } from '../../store/api/apiSlice'
import { getAllMenuItems, MenuItem } from '../../utils/menuData'
import { getMenuItemImage } from '../../utils/getMenuItemImage'
import './TableOrderPanel.css'

interface TableOrderPanelProps {
  tableId: number
  tableSeats: number
  tableShape: 'circle' | 'rect'
  onClose: () => void
  onConfirm: (orders: SeatOrder[]) => void
}

const TableOrderPanel: React.FC<TableOrderPanelProps> = ({
  tableId,
  tableSeats,
  tableShape,
  onClose,
  onConfirm,
}) => {
  const { user } = useAppSelector((state) => state.auth)
  const { data: favoritesData } = useGetFavoritesQuery(user?.id || 0, { skip: !user?.id })
  const favoriteDishIds = favoritesData?.favorites || []
  
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null)
  const [seatOrders, setSeatOrders] = useState<SeatOrder[]>(
    Array.from({ length: tableSeats }, (_, i) => ({
      seatNumber: i + 1,
      guest: { name: '', phone: '' },
      dishes: [],
    }))
  )
  const [selectedCategory, setSelectedCategory] = useState<string>('Все')
  const [showIngredientsModal, setShowIngredientsModal] = useState(false)
  const [selectedMenuItemForIngredients, setSelectedMenuItemForIngredients] = useState<MenuItem | null>(null)
  const [tempExcludedIngredients, setTempExcludedIngredients] = useState<string[]>([])
  const menuItems = getAllMenuItems()
  const categories = ['Все', ...(user ? ['Избранное'] : []), ...Array.from(new Set(menuItems.map(item => item.category)))]

  const getPlatePosition = (seatNumber: number, totalSeats: number, shape: 'circle' | 'rect') => {
    if (shape === 'circle') {
      const angle = ((seatNumber - 1) * 360) / totalSeats - 90
      const radius = 120
      const x = Math.cos((angle * Math.PI) / 180) * radius
      const y = Math.sin((angle * Math.PI) / 180) * radius
      return { x, y }
    } else {
      if (seatNumber === 1) {
        return { x: 0, y: -80 }
      } else {
        return { x: 0, y: 80 }
      }
    }
  }

  const handleSeatClick = (seatNumber: number) => {
    setSelectedSeat(seatNumber)
  }

  const handleAddDish = (menuItemId: string, excludedIngredients: string[] = []) => {
    if (!selectedSeat) return

    const newOrders = [...seatOrders]
    for (let i = 0; i < newOrders.length; i++) {
      if (newOrders[i].seatNumber === selectedSeat) {
        let found = false
        for (let j = 0; j < newOrders[i].dishes.length; j++) {
          const dish = newOrders[i].dishes[j]
          if (dish.menuItemId === menuItemId) {
            const dishIng = dish.excludedIngredients.sort().join(',')
            const newIng = excludedIngredients.sort().join(',')
            if (dishIng === newIng) {
              newOrders[i].dishes[j].quantity = dish.quantity + 1
              found = true
              break
            }
          }
        }
        if (!found) {
          newOrders[i].dishes.push({ menuItemId, quantity: 1, excludedIngredients })
        }
        break
      }
    }
    setSeatOrders(newOrders)
  }

  const handleAddDishClick = (menuItem: MenuItem) => {
    if (menuItem.ingredients && menuItem.ingredients.length > 0) {
      setSelectedMenuItemForIngredients(menuItem)
      setTempExcludedIngredients([])
      setShowIngredientsModal(true)
    } else {
      handleAddDish(menuItem.id, [])
    }
  }

  const handleConfirmIngredients = () => {
    if (selectedMenuItemForIngredients && selectedSeat) {
      const existingDish = seatOrders
        .find(o => o.seatNumber === selectedSeat)
        ?.dishes.find(d => d.menuItemId === selectedMenuItemForIngredients.id)
      
      if (existingDish) {
        setSeatOrders(prev => prev.map(order => {
          if (order.seatNumber === selectedSeat) {
            return {
              ...order,
              dishes: order.dishes.map(d =>
                d.menuItemId === selectedMenuItemForIngredients.id
                  ? { ...d, excludedIngredients: tempExcludedIngredients }
                  : d
              ),
            }
          }
          return order
        }))
      } else {
        handleAddDish(selectedMenuItemForIngredients.id, tempExcludedIngredients)
      }
      
      setShowIngredientsModal(false)
      setSelectedMenuItemForIngredients(null)
      setTempExcludedIngredients([])
    }
  }

  const handleToggleIngredient = (ingredient: string) => {
    setTempExcludedIngredients(prev => 
      prev.includes(ingredient)
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    )
  }

  const handleRemoveDish = (menuItemId: string) => {
    if (!selectedSeat) return

    const newOrders = [...seatOrders]
    for (let i = 0; i < newOrders.length; i++) {
      if (newOrders[i].seatNumber === selectedSeat) {
        for (let j = 0; j < newOrders[i].dishes.length; j++) {
          if (newOrders[i].dishes[j].menuItemId === menuItemId) {
            if (newOrders[i].dishes[j].quantity > 1) {
              newOrders[i].dishes[j].quantity = newOrders[i].dishes[j].quantity - 1
            } else {
              newOrders[i].dishes = newOrders[i].dishes.filter((d, idx) => idx !== j)
            }
            break
          }
        }
        break
      }
    }
    setSeatOrders(newOrders)
  }

  const handleGuestInfoChange = (seatNumber: number, field: 'name' | 'phone', value: string) => {
    setSeatOrders(prev => prev.map(order =>
      order.seatNumber === seatNumber
        ? { ...order, guest: { ...order.guest, [field]: value } }
        : order
    ))
  }

  const filteredMenuItems = selectedCategory === 'Все'
    ? menuItems
    : selectedCategory === 'Избранное'
    ? menuItems.filter(item => favoriteDishIds.includes(item.id))
    : menuItems.filter(item => item.category === selectedCategory)

  const selectedSeatOrder = selectedSeat
    ? seatOrders.find(o => o.seatNumber === selectedSeat)
    : null

  const handleConfirm = () => {
    onConfirm(seatOrders)
  }

  return (
    <div className="table-order-panel">
      <div className="table-order-panel__overlay" onClick={onClose}></div>
      <div className="table-order-panel__content">
        <div className="table-order-panel__header">
          <h2 className="table-order-panel__title">Стол №{tableId}</h2>
          <button className="table-order-panel__close" onClick={onClose}>×</button>
        </div>

        <div className="table-order-panel__body">
          {/* Левая часть - вид стола */}
          <div className="table-order-panel__table-view">
            <div className={`table-order-panel__table table-order-panel__table--${tableShape}`}>
              <div className="table-order-panel__table-number">{tableId}</div>
              {Array.from({ length: tableSeats }, (_, i) => {
                const seatNumber = i + 1
                const position = getPlatePosition(seatNumber, tableSeats, tableShape)
                const order = seatOrders.find(o => o.seatNumber === seatNumber)
                const dishCount = order?.dishes.reduce((sum, d) => sum + d.quantity, 0) || 0
                const hasGuest = order?.guest.name || order?.guest.phone

                return (
                  <div
                    key={seatNumber}
                    className={`table-order-panel__plate ${
                      selectedSeat === seatNumber ? 'table-order-panel__plate--selected' : ''
                    } ${dishCount > 0 ? 'table-order-panel__plate--has-dishes' : ''} ${
                      hasGuest ? 'table-order-panel__plate--has-guest' : ''
                    }`}
                    style={{
                      left: `calc(50% + ${position.x}px)`,
                      top: `calc(50% + ${position.y}px)`,
                    }}
                    onClick={() => handleSeatClick(seatNumber)}
                  >
                    <div className="table-order-panel__plate-icon">
                      {dishCount > 0 ? (
                        <span className="table-order-panel__plate-count">{dishCount}</span>
                      ) : (
                        <span className="table-order-panel__plate-plus">+</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="table-order-panel__menu-section">
            {selectedSeat ? (
              <>
                <div className="table-order-panel__seat-info">
                  <h3 className="table-order-panel__seat-title">Место {selectedSeat}</h3>
                  <div className="table-order-panel__guest-form">
                    <div className="table-order-panel__guest-form-row">
                      <div className="table-order-panel__guest-form-field">
                        <label className="table-order-panel__guest-form-label">Имя гостя</label>
                        <input
                          type="text"
                          className="table-order-panel__guest-form-input"
                          value={selectedSeatOrder?.guest.name || ''}
                          onChange={(e) => handleGuestInfoChange(selectedSeat, 'name', e.target.value)}
                          placeholder="Введите имя"
                        />
                      </div>
                      <div className="table-order-panel__guest-form-field">
                        <label className="table-order-panel__guest-form-label">Телефон</label>
                        <input
                          type="tel"
                          className="table-order-panel__guest-form-input"
                          value={selectedSeatOrder?.guest.phone || ''}
                          onChange={(e) => handleGuestInfoChange(selectedSeat, 'phone', e.target.value)}
                          placeholder="+7 (999) 999-99-99"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {user && favoriteDishIds.length > 0 && (
                  <div className="table-order-panel__favorites-section">
                    <h3 className="table-order-panel__favorites-title">Ваши избранные блюда</h3>
                    <div className="table-order-panel__favorites-list">
                      {menuItems
                        .filter(item => favoriteDishIds.includes(item.id))
                        .slice(0, 5)
                        .map(item => {
                          const dishInOrder = selectedSeatOrder?.dishes.find(d => d.menuItemId === item.id)
                          const quantity = dishInOrder?.quantity || 0
                          const image = getMenuItemImage(item.id)
                          
                          return (
                            <div
                              key={item.id}
                              className="table-order-panel__favorite-item"
                            >
                              {image && (
                                <div className="table-order-panel__favorite-image-wrapper">
                                  <img src={image} alt={item.name} className="table-order-panel__favorite-image" />
                                </div>
                              )}
                              <div className="table-order-panel__favorite-info">
                                <h4 className="table-order-panel__favorite-name">{item.name}</h4>
                                <p className="table-order-panel__favorite-price">{item.price} ₽</p>
                              </div>
                              <div className="table-order-panel__favorite-actions">
                                {quantity > 0 && (
                                  <button
                                    onClick={() => handleRemoveDish(item.id)}
                                    className="table-order-panel__quantity-btn table-order-panel__quantity-btn--remove"
                                  >
                                    −
                                  </button>
                                )}
                                {quantity > 0 && (
                                  <span className="table-order-panel__quantity">{quantity}</span>
                                )}
                                <button
                                  onClick={() => handleAddDishClick(item)}
                                  className="table-order-panel__quantity-btn table-order-panel__quantity-btn--add"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          )
                        })}
                    </div>
                    {favoriteDishIds.length > 5 && (
                      <button
                        className="table-order-panel__show-all-favorites"
                        onClick={() => setSelectedCategory('Избранное')}
                      >
                        Показать все избранные ({favoriteDishIds.length})
                      </button>
                    )}
                  </div>
                )}

                <div className="table-order-panel__categories">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`table-order-panel__category-btn ${
                        selectedCategory === category ? 'table-order-panel__category-btn--active' : ''
                      }`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <div className="table-order-panel__menu-items">
                  {filteredMenuItems.map(item => {
                    const dishInOrder = selectedSeatOrder?.dishes.find(d => d.menuItemId === item.id)
                    const quantity = dishInOrder?.quantity || 0
                    const image = getMenuItemImage(item.id)

                    return (
                      <div
                        key={item.id}
                        className={`table-order-panel__menu-item ${
                          quantity > 0 ? 'table-order-panel__menu-item--selected' : ''
                        } ${image ? 'table-order-panel__menu-item--with-image' : 'table-order-panel__menu-item--text-only'}`}
                      >
                        {quantity > 0 && (
                          <div className="table-order-panel__menu-item-badge">{quantity}</div>
                        )}
                        {image && (
                          <div className="table-order-panel__menu-item-image-wrapper">
                            <img
                              src={image}
                              alt={item.name}
                              className="table-order-panel__menu-item-image"
                            />
                          </div>
                        )}
                        <div className="table-order-panel__menu-item-content">
                          <div className="table-order-panel__menu-item-header">
                            <h3 className="table-order-panel__menu-item-name">{item.name}</h3>
                            <p className="table-order-panel__menu-item-weight-price">
                              {item.weight} / {item.price} р
                            </p>
                          </div>
                          <p className="table-order-panel__menu-item-description">{item.description}</p>
                          <div className="table-order-panel__menu-item-actions-wrapper">
                            {item.ingredients && item.ingredients.length > 0 && (
                              <button
                                className="table-order-panel__ingredients-btn"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  setSelectedMenuItemForIngredients(item)
                                  const dishInOrder = selectedSeatOrder?.dishes.find(d => d.menuItemId === item.id)
                                  setTempExcludedIngredients(dishInOrder?.excludedIngredients || [])
                                  setShowIngredientsModal(true)
                                }}
                              >
                                {quantity > 0 && dishInOrder?.excludedIngredients && dishInOrder.excludedIngredients.length > 0
                                  ? `Ингредиенты (Без: ${dishInOrder.excludedIngredients.length})`
                                  : 'Ингредиенты'}
                              </button>
                            )}
                            <div className="table-order-panel__menu-item-actions">
                              {quantity === 0 ? (
                                <button
                                  className="table-order-panel__add-to-menu-btn"
                                  onClick={() => handleAddDishClick(item)}
                                >
                                  Добавить
                                </button>
                              ) : (
                                <div className="table-order-panel__quantity-controls">
                                  <button
                                    className="table-order-panel__quantity-btn"
                                    onClick={() => handleRemoveDish(item.id)}
                                  >
                                    −
                                  </button>
                                  <span className="table-order-panel__quantity">{quantity}</span>
                                  <button
                                    className="table-order-panel__add-btn"
                                    onClick={() => {
                                      const dishInOrder = selectedSeatOrder?.dishes.find(d => d.menuItemId === item.id)
                                      handleAddDish(item.id, dishInOrder?.excludedIngredients || [])
                                    }}
                                  >
                                    +
                                  </button>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>

                {selectedSeatOrder && selectedSeatOrder.dishes.length > 0 && (
                  <div className="table-order-panel__selected-dishes">
                    <h4 className="table-order-panel__selected-title">Выбранные блюда:</h4>
                    {selectedSeatOrder.dishes.map(dish => {
                      const menuItem = menuItems.find(item => item.id === dish.menuItemId)
                      if (!menuItem) return null
                      return (
                        <div key={dish.menuItemId} className="table-order-panel__selected-dish">
                          <div className="table-order-panel__selected-dish-info">
                            <span className="table-order-panel__selected-dish-name">
                              {menuItem.name} × {dish.quantity}
                            </span>
                            {dish.excludedIngredients.length > 0 && (
                              <span className="table-order-panel__selected-dish-excluded">
                                Без: {dish.excludedIngredients.join(', ')}
                              </span>
                            )}
                          </div>
                          <button
                            className="table-order-panel__remove-dish-btn"
                            onClick={() => handleRemoveDish(dish.menuItemId)}
                          >
                            Удалить
                          </button>
                        </div>
                      )
                    })}
                  </div>
                )}
              </>
            ) : (
              <div className="table-order-panel__empty-state">
                <p>Выберите место за столом, чтобы добавить заказ</p>
              </div>
            )}
          </div>
        </div>

        <div className="table-order-panel__footer">
          <button
            className="table-order-panel__cancel-btn"
            onClick={onClose}
          >
            Отмена
          </button>
          <button
            className="table-order-panel__confirm-btn"
            onClick={handleConfirm}
          >
            Подтвердить заказ
          </button>
        </div>

        {/* Модальное окно для выбора ингредиентов */}
        {showIngredientsModal && selectedMenuItemForIngredients && (
          <div className="table-order-panel__ingredients-modal-overlay" onClick={() => setShowIngredientsModal(false)}>
            <div className="table-order-panel__ingredients-modal" onClick={(e) => e.stopPropagation()}>
              <div className="table-order-panel__ingredients-modal-header">
                <h3 className="table-order-panel__ingredients-modal-title">
                  Выберите ингредиенты для {selectedMenuItemForIngredients.name}
                </h3>
                <button 
                  className="table-order-panel__ingredients-modal-close"
                  onClick={() => setShowIngredientsModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="table-order-panel__ingredients-modal-content">
                <p className="table-order-panel__ingredients-modal-subtitle">
                  Отметьте ингредиенты, которые нужно убрать:
                </p>
                <div className="table-order-panel__ingredients-list">
                  {selectedMenuItemForIngredients.ingredients?.map(ingredient => (
                    <label 
                      key={ingredient}
                      className="table-order-panel__ingredient-checkbox"
                    >
                      <input
                        type="checkbox"
                        checked={tempExcludedIngredients.includes(ingredient)}
                        onChange={() => handleToggleIngredient(ingredient)}
                      />
                      <span className={tempExcludedIngredients.includes(ingredient) ? 'excluded' : ''}>
                        {ingredient}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="table-order-panel__ingredients-modal-footer">
                <button
                  className="table-order-panel__ingredients-modal-cancel"
                  onClick={() => setShowIngredientsModal(false)}
                >
                  Отмена
                </button>
                <button
                  className="table-order-panel__ingredients-modal-confirm"
                  onClick={handleConfirmIngredients}
                >
                  {seatOrders.find(o => o.seatNumber === selectedSeat)?.dishes.find(d => d.menuItemId === selectedMenuItemForIngredients.id) ? 'Сохранить' : 'Добавить'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default TableOrderPanel


