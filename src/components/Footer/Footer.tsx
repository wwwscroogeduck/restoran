import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__left">
          <h3 className="footer__title">La Bella Notte</h3>
          <div className="footer__links">
            <a href="/menu" className="footer__link">Основное меню</a>
            <a href="/#contact" className="footer__link">Контакты</a>
            <a href="/#about" className="footer__link">О ресторане</a>
            <a href="/#booking" className="footer__link">Бронирование стола</a>
          </div>
          <div className="footer__contacts">
            <p className="footer__contact">+ 7 999 999 99 99</p>
            <p className="footer__contact">ул. Победы, 41</p>
            <p className="footer__contact">labellanotte@mail.ru</p>
          </div>
        </div>
        <div className="footer__right">
          <div className="footer__map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2245.5!2d37.6!3d55.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTXCsDQ1JzAwLjAiTiAzN8KwMzYnMDAuMCJF!5e0!3m2!1sru!2sru!4v1234567890123!5m2!1sru!2sru"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Карта расположения ресторана"
              className="footer__map-iframe"
            ></iframe>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
