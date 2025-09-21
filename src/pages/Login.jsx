import { useState } from 'react';
import { useAuth } from '../store/auth';
import LangSwitch from '../components/LangSwitch';
import ThemeSwitch from '../components/ThemeSwitch';
import { useTranslation } from 'react-i18next';

export default function Login(){
  const { t } = useTranslation();
  const [username,setU] = useState('');
  const [password,setP] = useState('');
  const login = useAuth(s=>s.login);
  async function submit(e){ e.preventDefault(); await login(username,password); location.href = '/'; }
  return (
    <div className="h-screen grid place-items-center">
      <form onSubmit={submit} className="w-80 space-y-3 p-6 rounded-2xl shadow bg-white dark:bg-zinc-800">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-semibold">{t('login.title')}</h1>
          <div className="flex gap-2"><LangSwitch/><ThemeSwitch/></div>
        </div>
        <input className="w-full border rounded px-3 py-2" placeholder={t('login.username')} value={username} onChange={e=>setU(e.target.value)} />
        <input type="password" className="w-full border rounded px-3 py-2" placeholder={t('login.password')} value={password} onChange={e=>setP(e.target.value)} />
        <button className="w-full bg-black text-white rounded py-2"> {t('login.submit')} </button>
      </form>
    </div>
  );
}
