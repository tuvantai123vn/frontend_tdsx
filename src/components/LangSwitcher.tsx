import { Select } from 'antd'
import { useTranslation } from 'react-i18next'

export default function LangSwitcher(){
  const { i18n } = useTranslation()
  const value = i18n.language
  function onChange(v: string){
    i18n.changeLanguage(v)
    localStorage.setItem('lang', v)
  }
  return <Select size="small" value={value} onChange={onChange} style={{ width: 110 }}
    options={[{value:'vi',label:'Tiếng Việt'},{value:'en',label:'English'},{value:'zh',label:'中文'}]} />
}
