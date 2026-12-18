import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import CustomError from './CustomError';
import { loginUser } from '../api';
import './Auth.css';

export default function Login({ onAuthSuccess }) {
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    email: Yup.string()
      .email('Введіть коректну електронну адресу')
      .required('Електронна пошта є обов\'язковою'),
    password: Yup.string()
      .min(6, 'Пароль має містити щонайменше 6 символів')
      .required('Пароль є обов\'язковим')
  });

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      try {
        const response = await loginUser(values);
        localStorage.setItem('userEmail', response.email);
        onAuthSuccess(response.email);
        navigate('/');
      } catch (error) {
        alert(error.message || 'Помилка входу');
      }
    }
  });

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Вхід у 3D PrintShop</h2>
        <form onSubmit={formik.handleSubmit} className="auth-form">
          <div className="auth-group">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="user@mail.com"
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
              placeholder="Введіть пароль"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.password}
              className={formik.touched.password && formik.errors.password ? 'auth-input-error' : ''}
            />
            <CustomError touched={formik.touched.password} message={formik.errors.password} />
          </div>

          <button type="submit" className="auth-submit-btn">
            Увійти
          </button>
        </form>

        <p className="auth-switch">
          Ще не маєте акаунту? <Link to="/register">Зареєструватися</Link>
        </p>
      </div>
    </div>
  );
}