import { useNavigate } from 'react-router-dom'
import {
  dishEspaguetis,
  dishRisoto,
  dishCaprese,
  dishPizza,
  dishRucola,
  dishMare,
  dishMista,
  vafliImage,
  water1,
  esspreso,
  capuchino,
  latte,
  juice,
  limonad,
  tiramisuImage,
  cheesecakeImage,
  Chianti,
  Proseco,
  Negroni,
  Aperol,
  Limon,
  Margherita,
  Stagioni,
  Funghi,
  Diavola,
} from '../utils/menuImages'
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import React from 'react';
import { getDishIdByName } from '../utils/menuMapping'
import '../styles/pages/MenuPage.css'

const MenuPage = () => {
  const navigate = useNavigate()

  const handleDishClick = (dishName: string) => {
    const dishId = getDishIdByName(dishName)
    if (dishId) {
      navigate(`/dish/${dishId}`)
    }
  }

  const categories = [
    {
      id: 'salads',
      title: 'Салаты',
      items: [
        {
          id: 1,
          name: 'Caprese',
          weight: '250 г',
          price: '800 р',
          description: 'Салат из свежих томатов, моцареллы и базилика, заправленный оливковым маслом',
          image: dishCaprese,
        },
        {
          id: 2,
          name: 'Insalata di rucola',
          weight: '200 г',
          price: '750 р',
          description: 'Свежий салат из рукколы с пармезаном, вялеными томатами и бальзамическим уксусом',
          image: dishRucola,
        },
        {
          id: 3,
          name: 'Insalata mista',
          weight: '280 г',
          price: '650 р',
          description: 'Смешанный салат из свежих овощей с оливковым маслом и лимонным соком',
          image: dishMista,
        },
        {
          id: 4,
          name: 'Insalata di mare',
          weight: '300 г',
          price: '1200 р',
          description: 'Салат из морепродуктов с оливками, лимоном и свежей зеленью',
          image: dishMare,
        },
      ],
    },
    {
      id: 'pizza',
      title: 'Пицца',
      items: [
        {
          id: 1,
          name: 'Pizza con mortadella',
          weight: '350 г',
          price: '1200 р',
          description: 'Пицца с изысканным сочетанием сливочного сыра, нежной колбасы и хрустящих орехов',
          image: dishPizza,
        },
        {
          id: 2,
          name: 'Pizza Margherita',
          weight: '350 г',
          price: '900 р',
          description: 'Классическая пицца с томатным соусом, моцареллой и свежим базиликом',
          image: Margherita,
        },
        {
          id: 3,
          name: 'Pizza Quattro Stagioni',
          weight: '380 г',
          price: '1400 р',
          description: 'Пицца четыре сезона с артишоками, грибами, ветчиной и оливками',
          image: Stagioni,
        },
        {
          id: 4,
          name: 'Pizza Prosciutto e Funghi',
          weight: '360 г',
          price: '1300 р',
          description: 'Пицца с ветчиной и шампиньонами на нежном тесте',
          image: Funghi,
        },
        {
          id: 5,
          name: 'Pizza Diavola',
          weight: '370 г',
          price: '1350 р',
          description: 'Острая пицца с салями, перцем чили и моцареллой',
          image: Diavola,
        },
      ],
    },
    {
      id: 'pasta',
      title: 'Пасты',
      items: [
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
          name: 'Fettuccine Alfredo',
          weight: '350 г',
          price: '1100 р',
          description: 'Паста феттучини в сливочном соусе с пармезаном и черным перцем',
          image: null,
        },
        {
          id: 3,
          name: 'Penne all\'arrabbiata',
          weight: '300 г',
          price: '950 р',
          description: 'Острая паста пенне с томатным соусом, чесноком и красным перцем',
          image: null,
        },
        {
          id: 4,
          name: 'Lasagne al forno',
          weight: '400 г',
          price: '1600 р',
          description: 'Классическая лазанья с мясным соусом, бешамель и пармезаном',
          image: null,
        },
        {
          id: 5,
          name: 'Carbonara',
          weight: '330 г',
          price: '1300 р',
          description: 'Паста карбонара с беконом, яйцом, пармезаном и черным перцем',
          image: null,
        },
      ],
    },
    {
      id: 'hot-dishes',
      title: 'Горячие блюда',
      items: [
        {
          id: 1,
          name: 'Risoto con setas',
          weight: '400 г',
          price: '1200 р',
          description: 'Кремовое рисовое блюдо, приготовленное с лесными грибами и пармезаном',
          image: dishRisoto,
        },
        {
          id: 2,
          name: 'Osso Buco',
          weight: '450 г',
          price: '1800 р',
          description: 'Тушеная телячья голень с овощами и ризотто',
          image: null,
        },
        {
          id: 3,
          name: 'Saltimbocca alla Romana',
          weight: '300 г',
          price: '1500 р',
          description: 'Телятина с прошутто и шалфеем в белом вине',
          image: null,
        },
        {
          id: 4,
          name: 'Pollo alla Parmigiana',
          weight: '350 г',
          price: '1100 р',
          description: 'Куриная грудка в панировке с томатным соусом и моцареллой',
          image: null,
        },
      ],
    },
    {
      id: 'non-alcoholic',
      title: 'Напитки без алкоголя',
      items: [
        {
          id: 1,
          name: 'Espresso',
          weight: '30 мл',
          price: '200 р',
          description: 'Классический итальянский эспрессо',
          image: esspreso,
        },
        {
          id: 2,
          name: 'Cappuccino',
          weight: '200 мл',
          price: '350 р',
          description: 'Эспрессо с молочной пеной и какао',
          image: capuchino,
        },
        {
          id: 3,
          name: 'Latte',
          weight: '250 мл',
          price: '380 р',
          description: 'Эспрессо с молоком и молочной пеной',
          image: latte,
        },
        {
          id: 4,
          name: 'Fresh orange juice',
          weight: '250 мл',
          price: '450 р',
          description: 'Свежевыжатый апельсиновый сок',
          image: juice,
        },
        {
          id: 5,
          name: 'Limonata',
          weight: '300 мл',
          price: '400 р',
          description: 'Освежающий лимонад с мятой',
          image: limonad,
        },
        {
          id: 6,
          name: 'Аква Минирале',
          weight: '500 мл',
          price: '250 р',
          description: 'Негазированная вода',
          image: water1,
        },
      ],
    },
    {
      id: 'alcoholic',
      title: 'Алкогольные напитки',
      items: [
        {
          id: 1,
          name: 'Chianti Classico',
          weight: '750 мл',
          price: '3500 р',
          description: 'Красное вино из Тосканы',
          image: Chianti,
        },
        {
          id: 2,
          name: 'Prosecco',
          weight: '750 мл',
          price: '2800 р',
          description: 'Игристое белое вино',
          image: Proseco,
        },
        {
          id: 3,
          name: 'Negroni',
          weight: '100 мл',
          price: '600 р',
          description: 'Классический коктейль с джином, вермутом и кампари',
          image: Negroni,
        },
        {
          id: 4,
          name: 'Aperol Spritz',
          weight: '200 мл',
          price: '550 р',
          description: 'Освежающий коктейль с аперолем и просекко',
          image: Aperol,
        },
        {
          id: 5,
          name: 'Limoncello',
          weight: '50 мл',
          price: '400 р',
          description: 'Итальянский лимонный ликер',
          image: Limon,
        },
      ],
    },
    {
      id: 'desserts',
      title: 'Десерты',
      items: [
        {
          id: 1,
          name: 'Waffle belgi con gelato',
          weight: '250 г',
          price: '800 р',
          description: 'Хрустящие бельгийские вафли с воздушной текстурой, подаются с шариком ванильного мороженого и карамельным соусом',
          image: vafliImage,
        },
        {
          id: 2,
          name: 'Tiramisù',
          weight: '200 г',
          price: '900 р',
          description: 'Классический итальянский десерт из нежного сыра маскарпоне, пропитанных кофе савоярди и какао',
          image: tiramisuImage,
        },
        {
          id: 3,
          name: 'Cheesecake',
          weight: '220 г',
          price: '850 р',
          description: 'Нежный чизкейк с кремовой текстурой на основе творожного сыра, подается с ягодным соусом',
          image: cheesecakeImage,
        },
        {
          id: 4,
          name: 'Panna Cotta',
          weight: '180 г',
          price: '750 р',
          description: 'Нежный десерт с ванилью и ягодным соусом',
          image: null,
        },
        {
          id: 5,
          name: 'Gelato',
          weight: '150 г',
          price: '450 р',
          description: 'Итальянское мороженое на выбор: ваниль, шоколад, клубника',
          image: null,
        },
      ],
    },
  ]

  return (
    <div className="app">
      <main>
        <section className="menu-page">
          <Header />
          <div className="menu-page__container">
            <h1 className="menu-page__title">Полное меню</h1>
            
            {categories.map((category) => (
              <div key={category.id} className="menu-page__section">
                <h2 className="menu-page__section-title">{category.title}</h2>
                <div className="menu-page__grid">
                  {category.items.map((item) => (
                    <div 
                      key={item.id} 
                      className={`menu-page__item ${item.image ? 'menu-page__item--with-image' : 'menu-page__item--text-only'}`}
                      onClick={() => handleDishClick(item.name)}
                      style={{ cursor: 'pointer' }}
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
