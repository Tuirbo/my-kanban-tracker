import { useState } from 'react';

export const useForm = (initialValue) => {
  const [values, setValues] = useState(initialValue);
  const [errors, setErrors] = useState({});

  const validateField = (name, value) => {
    let error = '';

    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value) error = 'Email обязателен для заполнения';
      else if (!emailRegex.test(value)) error = 'Неверный формат email';
    }

    if (name === 'password') {
      if (!value) error = 'Пароль обязателен для заполнения';
      else if (value.length < 6) error = 'Пароль должен быть не менее 6 символов';
    }

    if (name === 'confirmPassword') {
      if (!value) error = 'Подтверждение пароля обязательно для заполнения';
      else if (value !== values.password) error = 'Пароли не совпадают';
    }

    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };
  
  const isFormValid = () => {
    const hasErrors = Object.values(errors).some((error) => error !== '');
    const hasEmptyFields = Object.values(values).some((field) => field === '');
    return !hasErrors && !hasEmptyFields;
  };

  return {
    values,
    errors,
    handleChange,
    isFormValid,
    setValues,
    setErrors,
  };
};