import { useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import CustomError from './CustomError';
import { createOrder } from '../api';
import './Checkout.css'; 

import { useDispatch } from 'react-redux';
import { clearCart } from '../redux/actions';

export default function Checkout() {
  const navigate = useNavigate();
  
  const dispatch = useDispatch();

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .matches(/^[A-Za-zА-Яа-яІіЇїЄє]+$/, 'Ім\'я повинно містити лише літери')
      .min(2, 'Ім\'я занадто коротке (мінімум 2 символи)')
      .required('Ім\'я є обов\'язковим полем'),
    
    email: Yup.string()
      .email('Введіть коректну електронну адресу (наприклад: user@mail.com)')
      .required('Електронна пошта є обов\'язковою'),
    
    phone: Yup.string()
      .matches(/^0\d{9}$/, 'Телефон має починатися з 0 та містити 10 цифр (наприклад: 0981234567)')
      .required('Номер телефону є обов\'язковим'),
    
    address: Yup.string()
      .min(0, 'Введіть повну адресу (мінімум 10 символів)')
      .required('Адреса доставки є обов\'язковою'),
    
    zipCode: Yup.string()
      .matches(/^\d{5}$/, 'Індекс повинен складатися рівно з 5 цифр')
      .required('Поштовий індекс є обов\'язковим')
  });

  const formik = useFormik({
    initialValues: {
      firstName: '',
      email: '',
      phone: '',
      address: '',
      zipCode: ''
    },
    validationSchema: validationSchema,
    
    onSubmit: async (values) => {
      try {
        const orderData = {
          customerInfo: values,
        };

        await createOrder(orderData);
        
        console.log('Дані успішно відправлені на сервер!');

        dispatch(clearCart());
        
        navigate('/success');
        
      } catch (error) {
        alert('Сталася помилка при відправці замовлення. Перевірте, чи запущено сервер.');
      }
    }
  });

  return (
    <div className="checkout-page">
      <h2>Оформлення замовлення</h2>
      <form onSubmit={formik.handleSubmit} className="checkout-form">
        
        <div className="form-group">
          <label htmlFor="firstName">Ім'я:</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.firstName}
            className={formik.touched.firstName && formik.errors.firstName ? 'input-error' : ''}
          />
          <CustomError touched={formik.touched.firstName} message={formik.errors.firstName} />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            name="email"
            type="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            className={formik.touched.email && formik.errors.email ? 'input-error' : ''}
          />
          <CustomError touched={formik.touched.email} message={formik.errors.email} />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Телефон:</label>
          <div className="phone-input-wrapper">
            <span className="phone-prefix">+38</span>
            <input
              id="phone"
              name="phone"
              type="text"
              placeholder="0971234567"
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              value={formik.values.phone}
              className={formik.touched.phone && formik.errors.phone ? 'input-error' : ''}
            />
          </div>
          <CustomError touched={formik.touched.phone} message={formik.errors.phone} />
        </div>

        <div className="form-group">
          <label htmlFor="address">Адреса доставки:</label>
          <input
            id="address"
            name="address"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.address}
            className={formik.touched.address && formik.errors.address ? 'input-error' : ''}
          />
          <CustomError touched={formik.touched.address} message={formik.errors.address} />
        </div>

        <div className="form-group">
          <label htmlFor="zipCode">Поштовий індекс:</label>
          <input
            id="zipCode"
            name="zipCode"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.zipCode}
            className={formik.touched.zipCode && formik.errors.zipCode ? 'input-error' : ''}
          />
          <CustomError touched={formik.touched.zipCode} message={formik.errors.zipCode} />
        </div>

        <button type="submit" className="checkout-submit-btn">
          Підтвердити замовлення
        </button>
      </form>
    </div>
  );
}