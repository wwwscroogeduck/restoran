import { Link } from 'react-router-dom'
import { useAppSelector } from '../../store/hooks'
import './Header.css'

const Header = () => {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth)

  return (
    <header className="header">
      <nav className="header__nav">
        <ul className="header__menu">
          <li className="header__item">
            <Link to="/" className="header__link">Главная</Link>
          </li>
          <li className="header__item">
            <Link to="/menu" className="header__link">Меню</Link>
          </li>
          <li className="header__item">
            <Link to="/booking" className="header__link">Бронирование</Link>
          </li>
          {isAuthenticated ? (
            <li className="header__item">
              <Link to="/profile" className="header__link header__link--user">
                {user?.name}
              </Link>
            </li>
          ) : (
            <li className="header__item">
              <Link to="/login" className="header__link">Вход</Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}

export default Header
