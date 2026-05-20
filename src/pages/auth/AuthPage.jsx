import { useContext, useState } from 'react';
import { FiLock, FiMail } from 'react-icons/fi';
import { AuthContext } from '@/context/authContext.js';
import { useForm } from '@/hooks/useForm';
import toast from 'react-hot-toast';

export const AuthPage = () => {
  const { login } = useContext(AuthContext);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { values, errors, handleChange, isFormValid, setValues, setErrors } = useForm({
    email: '',
    password: '',
    confirmPassword: '',
  });

  const isLoginFormValid = () => {
    const hasEmptyRequiredFields = !values.email || !values.password;
    const hasLoginErrors = Boolean(errors.email) || Boolean(errors.password);
    return !hasEmptyRequiredFields && !hasLoginErrors;
  };

  const toggleMode = () => {
    setIsLoginMode(!isLoginMode);
    setValues({
      email: '',
      password: '',
      confirmPassword: '',
    });
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoginMode ? !isLoginFormValid() : !isFormValid()) return;

    setIsSubmitting(true);
    try {
      if (isLoginMode) {
        await login(values.email, values.password);
        toast.success('Успешный вход!');
      } else {
        await new Promise((resolve) => setTimeout(resolve, 1000));
        toast.success('Регистрация прошла успешно! Теперь вы можете войти.');
        toggleMode();
        setIsLoginMode(true);
      }
    } catch (error) {
      console.error(error);
      toast.error('Ошибка при аутентификации. Пожалуйста, попробуйте снова.');
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100 transition-all">
        {/* Заголовок */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-slate-800 tracking-tight">
            {isLoginMode ? 'С возвращением!' : 'Создать аккаунт'}
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            {isLoginMode
              ? 'Войдите в свой Kanban-трекер'
              : 'Зарегистрируйтесь, чтобы начать работу'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
              Email
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <FiMail size={18} />
              </span>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                placeholder="example@mail.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${
                  errors.email
                    ? 'border-red-400 focus:ring-red-200 focus:border-red-400'
                    : 'border-slate-200 focus:ring-indigo-100 focus:border-brand-primary'
                }`}
              />
            </div>
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
              Пароль
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <FiLock size={18} />
              </span>
              <input
                type="password"
                name="password"
                value={values.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${
                  errors.password
                    ? 'border-red-400 focus:ring-red-200 focus:border-red-400'
                    : 'border-slate-200 focus:ring-indigo-100 focus:border-brand-primary'
                }`}
              />
            </div>
            {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
          </div>

          {!isLoginMode && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">
                Подтвердите пароль
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                  <FiLock size={18} />
                </span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={values.confirmPassword}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 transition-all ${
                    errors.confirmPassword
                      ? 'border-red-400 focus:ring-red-200 focus:border-red-400'
                      : 'border-slate-200 focus:ring-indigo-100 focus:border-brand-primary'
                  }`}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={(isLoginMode ? !isLoginFormValid() : !isFormValid()) || isSubmitting}
            className="w-full py-3 px-4 bg-brand-primary text-white font-medium rounded-xl text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 active:scale-[0.98] focus:outline-none transition-all disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : isLoginMode ? (
              'Войти'
            ) : (
              'Зарегистрироваться'
            )}
          </button>
        </form>

        <div className="text-center mt-6">
          <button
            onClick={toggleMode}
            className="text-xs text-brand-primary font-medium hover:underline focus:outline-none cursor-pointer"
          >
            {isLoginMode ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
          </button>
        </div>
      </div>
    </div>
  );
};
