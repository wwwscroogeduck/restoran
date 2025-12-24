import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useRegisterMutation } from '../../store/api/apiSlice'
import { setCredentials } from '../../store/slices/authSlice'
import { useAppDispatch } from '../../store/hooks'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import './AuthPage.css'

const RegisterPage = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [register, { isLoading: loading }] = useRegisterMutation()

  const handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value)
  }

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
  }

  const handleChangeConfirmPassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfirmPassword(e.target.value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('Пароли не совпадают')
      return
    }

    if (password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов')
      return
    }

    try {
      const result = await register({ email, password, name }).unwrap()
      dispatch(setCredentials({ 
        user: { id: result.id, email: result.email, name: result.name },
        token: result.token 
      }))
      navigate('/')
    } catch (err: unknown) {
      const error = err as { data?: { error?: string }; message?: string };
      setError(error.data?.error || error.message || 'Произошла ошибка при регистрации')
    }
  }

  return (
    <div className="app">
      <main>
        <section className="auth-page">
          <Header />
          <div className="auth-page__container">
            <div className="auth-page__content">
              <h1 className="auth-page__title">Регистрация</h1>
              <p className="auth-page__subtitle">Создайте аккаунт в La Bella Notte</p>

              <form className="auth-page__form" onSubmit={handleSubmit}>
                {error && <div className="auth-page__error">{error}</div>}

                <div className="auth-page__field">
                  <label htmlFor="name" className="auth-page__label">
                    Имя
                  </label>
                  <input
                    id="name"
                    type="text"
                    className="auth-page__input"
                    value={name}
                    onChange={handleChangeName}
                    required
                    placeholder="Ваше имя"
                  />
                </div>

                <div className="auth-page__field">
                  <label htmlFor="email" className="auth-page__label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className="auth-page__input"
                    value={email}
                    onChange={handleChangeEmail}
                    required
                    placeholder="your@email.com"
                  />
                </div>

                <div className="auth-page__field">
                  <label htmlFor="password" className="auth-page__label">
                    Пароль
                  </label>
                  <input
                    id="password"
                    type="password"
                    className="auth-page__input"
                    value={password}
                    onChange={handleChangePassword}
                    required
                    placeholder="••••••••"
                    minLength={6}
                  />
                </div>

                <div className="auth-page__field">
                  <label htmlFor="confirmPassword" className="auth-page__label">
                    Подтвердите пароль
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    className="auth-page__input"
                    value={confirmPassword}
                    onChange={handleChangeConfirmPassword}
                    required
                    placeholder="••••••••"
                    minLength={6}
                  />
                </div>

                <button
                  type="submit"
                  className="auth-page__button"
                  disabled={loading}
                >
                  {loading ? 'Регистрация...' : 'Зарегистрироваться'}
                </button>
              </form>

              <p className="auth-page__footer-text">
                Уже есть аккаунт?{' '}
                <Link to="/login" className="auth-page__link">
                  Войти
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default RegisterPage

