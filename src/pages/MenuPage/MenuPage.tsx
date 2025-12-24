import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import { getDishIdByName } from '../../utils/menuMapping'
import { menuPageCategories } from '../../utils/menuPageData'
import './MenuPage.css'

const MenuPage = () => {
  const navigate = useNavigate()

  const handleDishClick = (dishName: string) => {
    const dishId = getDishIdByName(dishName)
    if (dishId) {
      navigate(`/dish/${dishId}`)
    }
  }

  const getMenuItemClassName = (hasImage: boolean) => {
    return hasImage 
      ? 'menu-page__item menu-page__item--with-image' 
      : 'menu-page__item menu-page__item--text-only';
  }

  return (
    <div className="app">
      <main>
        <section className="menu-page">
          <Header />
          <div className="menu-page__container">
            <h1 className="menu-page__title">Полное меню</h1>
            
            {menuPageCategories.map((category) => (
              <div key={category.id} className="menu-page__section">
                <h2 className="menu-page__section-title">{category.title}</h2>
                <div className="menu-page__grid">
                  {category.items.map((item) => (
                    <div 
                      key={item.id} 
                      className={getMenuItemClassName(!!item.image)}
                      onClick={() => handleDishClick(item.name)}
                    >
                      {item.image && (
                        <div className="menu-page__item-image">
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="menu-page__item-img"
                          />
                        </div>
                      )}
                      <div className="menu-page__item-content">
                        <div className="menu-page__item-header">
                          <h3 className="menu-page__item-name">{item.name}</h3>
                          <p className="menu-page__item-weight-price">{item.weight} / {item.price}</p>
                        </div>
                        <p className="menu-page__item-description">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default MenuPage
