import dishEspaguetis from '../../assets/images/dish-espaguetis-45f04b.png'
import dishRisoto from '../../assets/images/dish-risoto-45f04b.png'
import dishCaprese from '../../assets/images/dish-caprese-45f04b.png'
import dishPizza from '../../assets/images/dish-pizza-45f04b.png'
import './Menu.css'

const Menu = () => {
  const dishes = [
    {
      id: 1,
      name: 'Espaguetis con vongole',
      weight: '320 г',
      price: '1500 р',
      description: 'Классическое итальянское блюдо из пасты со свежими моллюсками (вонголе) в легком соусе',
      image: dishEspaguetis,
    },
    {
      id: 2,
      name: 'Risoto con setas',
      weight: '400 г',
      price: '1200 р',
      description: 'Кремовое рисовое блюдо, приготовленное с лесными грибами и пармезаном',
      image: dishRisoto,
    },
    {
      id: 3,
      name: 'Caprese',
      weight: '250 г',
      price: '800 р',
      description: 'Салат из свежих томатов, моцареллы и базилика, заправленный оливковым маслом',
      image: dishCaprese,
    },
    {
      id: 4,
      name: 'Pizza con mortadella',
      weight: '250 г',
      price: '800 р',
      description: 'Пицца с изысканным сочетанием сливочного сыра, нежной колбасы и хрустящих орехов',
      image: dishPizza,
    },
  ]

  return (
    <section className="menu-section" id="menu">
      <div className="menu-section__header">
        <h2 className="menu-section__title">Что мы готовим</h2>
      </div>
      
      <div className="menu-section__content">
        <div className="menu-section__description-wrapper">
          <p className="menu-section__description">
            Сочетание классики и авторских рецептов. Выберите из свежих закусок, 
            сытных горячих блюд и сладких десертов, которые тают во рту. Каждый 
            ингредиент тщательно отбирается, а каждая подача — продумана до мелочей.
          </p>
          <a href="/menu" className="menu-section__link">Посмотреть все меню</a>
        </div>
        
        <div className="menu-section__dishes">
          {dishes.map((dish) => (
            <div key={dish.id} className="dish-card">
              <div className="dish-card__image-wrapper">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="dish-card__image"
                />
              </div>
              <div className="dish-card__info">
                <div className="dish-card__header">
                  <h3 className="dish-card__name">{dish.name}</h3>
                  <p className="dish-card__weight-price">{dish.weight} / {dish.price}</p>
                </div>
                <p className="dish-card__description">{dish.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
