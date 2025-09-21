import { useTranslation } from 'react-i18next';
export default function LangSwitch(){
  const { i18n } = useTranslation();
  function set(l){ i18n.changeLanguage(l); localStorage.setItem('lng', l); }
  return (
    <select className="border rounded px-2 py-1" value={i18n.language} onChange={e=>set(e.target.value)}>
      <option value="vi">VI</option>
      <option value="en">EN</option>
      <option value="zh">中文</option>
    </select>
  );
}
