import { Link } from 'react-router-dom';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 text-center px-4">
      <h1 className="text-7xl font-black text-brand-primary mb-4">404</h1>
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Страница не найдена</h2>
      <p className="text-slate-500 mb-8 max-w-md">
        Кажется, вы перешли по неверной ссылке или страница была удалена.
      </p>
      <Link
        to="/"
        className="px-6 py-3 bg-brand-primary text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
      >
        Вернуться на главную
      </Link>
    </div>
  );
};
