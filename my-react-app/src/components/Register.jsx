import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import CustomError from './CustomError';
import { registerUser } from '../api';
import './Auth.css';

export default function Register({ onAuthSuccess }) {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    username: Yup.string()
      .min(2, 'Ім\'я має містити щонайменше 2 символи')
      .required('Ім\'я користувача є обов\'язковим'),
    email: Yup.string()
      .email('Введіть коректну електронну адресу')
      .required('Електронна пошта є обов\'язковою'),
    password: Yup.string()
      .min(6, 'Пароль має містити щонайменше 6 символів')
      .required('Пароль є обов\'язковим'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Паролі не збігаються')
      .required('Підтвердіть пароль')
  });

  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const response = await registerUser(values);
        localStorage.setItem('userEmail', response.email);
        onAuthSuccess(response.email);
        navigate('/');
      } catch (error) {
        alert(error.message || 'Помилка реєстрації');
      }
    }
  });

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Реєстрація</h2>
        <form onSubmit={formik.handleSubmit} className="auth-form">
          <div className="auth-group">
            <label htmlFor="username">Ім'я користувача:</label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="ім'я користувача"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.username}
              className={formik.touched.username && formik.errors.username ? 'auth-input-error' : ''}
            />
            <CustomError touched={formik.touched.username} message={formik.errors.username} />
          </div>

          <div className="auth-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="user@gmail.com"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.email}
              className={formik.touched.email && formik.errors.email ? 'auth-input-error' : ''}
            />
            <CustomError touched={formik.touched.email} message={formik.errors.email} />
          </div>

          <div className="auth-group">
            <label htmlFor="password">Пароль:</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Мінімум 6 символів"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className={formik.touched.password && formik.errors.password ? 'auth-input-error' : ''}
            />
            <CustomError touched={formik.touched.password} message={formik.errors.password} />
          </div>

          <div className="auth-group">
            <label htmlFor="confirmPassword">Підтвердження пароля:</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Повторіть пароль"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.confirmPassword}
              className={formik.touched.confirmPassword && formik.errors.confirmPassword ? 'auth-input-error' : ''}
            />
            <CustomError touched={formik.touched.confirmPassword} message={formik.errors.confirmPassword} />
          </div>

          <button type="submit" className="auth-submit-btn">
            Зареєструватися
          </button>
        </form>

        <p className="auth-switch">
          Вже маєте акаунт? <Link to="/login">Увійти</Link>
        </p>
      </div>
    </div>
  );
}