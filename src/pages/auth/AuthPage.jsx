import { useContext, useState, useMemo } from 'react';
import { Lock, User, Mail, Eye, EyeOff, CheckCircle2, XCircle } from 'lucide-react';
import { AuthContext } from '@/context/authContext.js';
import { useForm } from '@/hooks/useForm';
import toast from 'react-hot-toast';

export const AuthPage = () => {
  const { login, register } = useContext(AuthContext);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { values, errors, handleChange, isFormValid, setValues, setErrors } = useForm({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
  });

  const passwordRequirements = useMemo(() => ({
    minLength: values.password.length >= 8,
    hasNumber: /\d/.test(values.password),
    hasSpecial: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(values.password),
  }), [values.password]);

  const isLoginFormValid = () => {
    const hasEmptyRequiredFields = !values.email || !values.password;
    const hasLoginErrors = Boolean(errors.email) || Boolean(errors.password);
    return !hasEmptyRequiredFields && !hasLoginErrors;
  };

  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setIsLoginMode(!isLoginMode);
    setValues({
      email: '',
      password: '',
      confirmPassword: '',
      name: '',
    });
    setErrors({});
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoginMode ? !isLoginFormValid() : !isFormValid()) return;

    if (isSignUp) {
      if (values.password !== values.confirmPassword) {
        toast.error('Пароли не совпадают');
        return;
      }
      if (!passwordRequirements.minLength || !passwordRequirements.hasNumber || !passwordRequirements.hasSpecial) {
        toast.error('Пароль не соответствует требованиям');
        return;
      }
      if (!values.name.trim()) {
        toast.error('Пожалуйста, введите ваше имя');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (isLoginMode) {
        await login(values.email, values.password);
        toast.success('Успешный вход!');
      } else {
        await register(values.name, values.email, values.password);
        toast.success('Регистрация прошла успешно!');
      }
    } catch (error) {
      console.error('Ошибка аутентификации:', error);
      const errorMessage = error.response?.data?.message || 'Ошибка при аутентификации. Пожалуйста, попробуйте снова.';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
   <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>


      <div className="relative w-full max-w-md mx-4 z-10">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-8">
          

          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full mb-4 shadow-lg shadow-indigo-500/20">
              <Lock className="text-white" size={24} />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              {isSignUp ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-slate-600">
              {isSignUp ? 'Sign up to get started' : 'Sign in to your account'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {isSignUp && (
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-900 placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>
            )}


            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full pl-11 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-900 placeholder:text-slate-400"
                  required
                />
              </div>
              {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
            </div>


            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-900 placeholder:text-slate-400"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}

              {isSignUp && values.password.length > 0 && (
                <div className="mt-3 space-y-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <div className="flex items-center gap-2 text-sm">
                    {passwordRequirements.minLength ? (
                      <CheckCircle2 size={16} className="text-green-600 shrink-0" />
                    ) : (
                      <XCircle size={16} className="text-slate-400 shrink-0" />
                    )}
                    <span className={passwordRequirements.minLength ? 'text-green-600 font-medium' : 'text-slate-600'}>
                      At least 8 characters
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    {passwordRequirements.hasNumber ? (
                      <CheckCircle2 size={16} className="text-green-600 shrink-0" />
                    ) : (
                      <XCircle size={16} className="text-slate-400 shrink-0" />
                    )}
                    <span className={passwordRequirements.hasNumber ? 'text-green-600 font-medium' : 'text-slate-600'}>
                      Contains a number
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    {passwordRequirements.hasSpecial ? (
                      <CheckCircle2 size={16} className="text-green-600 shrink-0" />
                    ) : (
                      <XCircle size={16} className="text-slate-400 shrink-0" />
                    )}
                    <span className={passwordRequirements.hasSpecial ? 'text-green-600 font-medium' : 'text-slate-600'}>
                      Contains a special character
                    </span>
                  </div>
                </div>
              )}
            </div>

            {isSignUp && (
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={values.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className="w-full pl-11 pr-12 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-900 placeholder:text-slate-400"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {values.confirmPassword && values.password !== values.confirmPassword && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1 font-medium">
                    <XCircle size={14} />
                    Passwords do not match
                  </p>
                )}
              </div>
            )}

            {!isSignUp && (
              <div className="flex justify-end">
                <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors">
                  Forgot Password?
                </a>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Loading...' : (isSignUp ? 'Create Account' : 'Sign In')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-slate-600">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={toggleMode}
                className="text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
              >
                {isSignUp ? 'Sign in' : 'Sign up'}
              </button>
            </p>
          </div>
     
        </div>

        {/* Подпись снизу карточки */}
        <p className="text-center mt-6 text-sm text-slate-400">
          Protected by industry-standard encryption
        </p>
      </div>
    </div>
  );
};
