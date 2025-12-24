import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useLoginMutation } from '../../store/api/apiSlice'
import { setCredentials } from '../../store/slices/authSlice'
import { useAppDispatch } from '../../store/hooks'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import './AuthPage.css'

const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [login, { isLoading: loading }] = useLoginMutation()

  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }

  const handleChangePassword = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const result = await login({ email, password }).unwrap()
      dispatch(setCredentials({ 
        user: { id: result.id, email: result.email, name: result.name },
        token: result.token 
      }))
      navigate('/')
    } catch (err: unknown) {
      const error = err as { data?: { error?: string }; message?: string };
      setError(error.data?.error || error.message || 'Произошла ошибка при входе')
    }
  }

  return (
    <div className="app">
      <main>
        <section className="auth-page">
          <Header />
          <div className="auth-page__container">
            <div className="auth-page__content">
              <h1 className="auth-page__title">Вход</h1>
              <p className="auth-page__subtitle">Добро пожаловать в La Bella Notte</p>

              <form className="auth-page__form" onSubmit={handleSubmit}>
                {error && <div className="auth-page__error">{error}</div>}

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
                  />
                </div>

                <button
                  type="submit"
                  className="auth-page__button"
                  disabled={loading}
                >
                  {loading ? 'Вход...' : 'Войти'}
                </button>
              </form>

              <p className="auth-page__footer-text">
                Нет аккаунта?{' '}
                <Link to="/register" className="auth-page__link">
                  Зарегистрироваться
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

export default LoginPage

