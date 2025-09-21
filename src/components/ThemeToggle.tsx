import { useTheme } from '../lib/theme'
export default function ThemeToggle(){
  const { theme, toggle } = useTheme()
  return <button onClick={toggle} className="px-3 py-1 rounded border">{theme==='dark'?'🌙':'☀️'}</button>
}
