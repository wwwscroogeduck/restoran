import vafliImage from '../../assets/images/vafli.jpg'
import tiramisuImage from '../../assets/images/tiramisy.jpg'
import cheesecakeImage from '../../assets/images/cizkeik.jpg'
import './FeaturedDishes.css'

const FeaturedDishes = () => {
  const desserts = [
    {
      id: 1,
      name: 'Waffle belgi con gelato alla vaniglia e cioccolato dorato',
      weight: '250 г',
      price: '800 р',
      description: 'Хрустящие бельгийские вафли с воздушной текстурой, подаются с шариком ванильного мороженого и карамельным соусом',
      image: vafliImage,
    },
    {
      id: 2,
      name: 'Tiramisù al cacao con cracker dolci e frutti di bosco',
      weight: '200 г',
      price: '900 р',
      description: 'Классический итальянский десерт из нежного сыра маскарпоне, пропитанных кофе савоярди и какао',
      image: tiramisuImage,
    },
    {
      id: 3,
      name: 'Una fetta di cheesecake con salsa ai frutti rossi',
      weight: '220 г',
      price: '850 р',
      description: 'Нежный чизкейк с кремовой текстурой на основе творожного сыра, подается с ягодным соусом',
      image: cheesecakeImage,
    },
  ]

  return (
    <section className="special-offers" id="special-offers">
      <div className="special-offers__container">
        <h2 className="special-offers__title">Специальные предложения</h2>
        <p className="special-offers__description">
          Попробуйте наши сезонные блюда и специальные предложения! Только в 
          этом месяце — новые авторские десерты, которые порадуют каждого гостя.
        </p>
        <div className="special-offers__images">
          {desserts.map((dessert) => (
            <div key={dessert.id} className="dish-card">
              <div className="dish-card__image-wrapper">
                <img 
                  src={dessert.image} 
                  alt={dessert.name} 
                  className="dish-card__image"
                />
              </div>
              <div className="dish-card__info">
                <div className="dish-card__header">
                  <h3 className="dish-card__name">{dessert.name}</h3>
                  <p className="dish-card__weight-price">{dessert.weight} / {dessert.price}</p>
                </div>
                <p className="dish-card__description">{dessert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedDishes
