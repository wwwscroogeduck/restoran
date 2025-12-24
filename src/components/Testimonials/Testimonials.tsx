import aboutImage from '../../assets/images/about-image.png'
import RestaurantPlan from '../RestaurantPlan/RestaurantPlan'
import './Testimonials.css'
import './Features.css'

const Testimonials = () => {
  return (
    <>
      <section className="why-us" id="why-us">
        <div className="why-us__container">
          <div className="why-us__left">
              <h2 className="why-us__title">Почему мы</h2>
            <p className="why-us__text">
              В нашем ресторане мы верим, что еда - это не просто питание, а 
              маленькое гастрономическое путешествие. Каждое блюдо создаётся с 
              вниманием к деталям: свежие ингредиенты, гармоничное сочетание вкусов 
              и эстетичная подача.
            </p>
          </div>
          
          <div className="why-us__center">
            <div className="why-us__image-wrapper">
              <img 
                src={aboutImage} 
                alt="About restaurant" 
                className="why-us__image"
              />
              <div className="why-us__testimonial">
                <div className="why-us__testimonial-avatar"></div>
                <p className="why-us__testimonial-text">
                  Я готовлю так, чтобы каждое блюдо рассказывало историю и оставляло 
                  воспоминания на вкус
                </p>
              </div>
            </div>
          </div>
          
          <div className="why-us__right">
            <p className="why-us__text">
              Мы тщательно подбираем продукты, следим за сезонностью и всегда 
              стремимся удивлять наших гостей новыми сочетаниями
            </p>
          </div>
          
          <div className="why-us__titles">
            <h2 className="why-us__title-large">La Bella Notte</h2>
          </div>
        </div>
      </section>
      
      <section className="features" id="features">
        <div className="features__container">
          <h2 className="features__title">Особенности ресторана</h2>
          <p className="features__description">
            Перед посещением ресторана обязательно нужно забронировать место, в 
            котором бы вам было удобно проводить вечер. На первом этаже живая 
            музыка и места без доплаты, на втором этаже разместились VIP места с 
            закрытым пространством для каждого стола
          </p>
          <RestaurantPlan />
        </div>
      </section>
    </>
  )
}

export default Testimonials
