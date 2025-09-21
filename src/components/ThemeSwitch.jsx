export default function ThemeSwitch(){
  const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  function toggle(){
    const next = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next? 'dark':'light');
  }
  return <button onClick={toggle} className="px-2 py-1 rounded border">{isDark? '🌙':'☀️'}</button>;
}
