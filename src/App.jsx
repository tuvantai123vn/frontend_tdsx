import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './store/auth';
import LangSwitch from './components/LangSwitch';
import ThemeSwitch from './components/ThemeSwitch';
import { useEffect } from 'react';

export default function App(){
  const { role, logout } = useAuth();
  const loc = useLocation();
  const nav = useNavigate();
  useEffect(()=>{ const saved = localStorage.getItem('theme'); document.documentElement.classList.toggle('dark', saved==='dark'); },[]);
  function doLogout(){ logout(); nav('/login'); }
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 dark:text-zinc-100">
      <header className="border-b dark:border-zinc-800">
        <div className="max-w-6xl mx-auto flex items-center justify-between p-3">
          <div className="flex items-center gap-4">
            <Link to="/" className="font-semibold">QL Tiến độ SX</Link>
            <Link to="/orders" className={linkCls(loc.pathname.startsWith('/orders'))}>Đơn hàng</Link>
            <Link to="/reports" className={linkCls(loc.pathname.startsWith('/reports'))}>Báo cáo</Link>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <LangSwitch/>
            <ThemeSwitch/>
            <span>Vai trò: <b>{role}</b></span>
            <button onClick={doLogout} className="px-2 py-1 rounded bg-gray-900 text-white dark:bg-white dark:text-black">Đăng xuất</button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-4">
        <Outlet/>
      </main>
    </div>
  );
}
function linkCls(active){ return `text-sm ${active? 'font-semibold': 'text-gray-600 dark:text-gray-300'}`; }
