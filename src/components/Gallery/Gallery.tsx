import gallery1 from '../../assets/images/gallery-1.png'
import gallery2 from '../../assets/images/gallery-2.png'
import './Gallery.css'

const Gallery = () => {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery__container">
        <div className="gallery__images">
          <div className="gallery__image-wrapper gallery__image-wrapper--large">
            <img 
              src={gallery1} 
              alt="Gallery image 1" 
              className="gallery__image"
            />
          </div>
          <div className="gallery__image-wrapper gallery__image-wrapper--small">
            <img 
              src={gallery2} 
              alt="Gallery image 2" 
              className="gallery__image"
            />
          </div>
        </div>
        <p className="gallery__text">
          Мы создаём уютную атмосферу, готовим из свежих ингредиентов и 
          тщательно подбираем каждый рецепт. Наша цель — не просто накормить, а 
          подарить незабываемые гастрономические впечатления.
        </p>
      </div>
    </section>
  )
}

export default Gallery
