import { useEffect, useState } from 'react'
import { chat } from '../lib/socket'
import { useTranslation } from 'react-i18next'

export default function ChatPanel({ maViTinh }:{ maViTinh: string }){
  const { t } = useTranslation()
  const [msgs, setMsgs] = useState<{user:string,text:string,at:number}[]>([])
  const [text, setText] = useState('')

  useEffect(()=>{
    chat.emit('join', maViTinh)
    const onMsg = (m:any)=> setMsgs(x=>[...x, m])
    chat.on('message', onMsg)
    return ()=>{ chat.off('message', onMsg) }
  },[maViTinh])

  function send(){
    if(!text.trim()) return
    chat.emit('message', { room: maViTinh, user: 'me', text })
    setText('')
  }

  return (
    <div className="flex flex-col h-full border rounded-xl p-3">
      <div className="font-semibold mb-2">{t('chatFor')} {maViTinh}</div>
      <div className="flex-1 overflow-auto space-y-2">
        {msgs.map((m,i)=> <div key={i} className="text-sm"><b>{m.user}:</b> {m.text}</div>)}
      </div>
      <div className="flex gap-2 mt-2">
        <input className="border rounded px-2 py-1 flex-1" value={text} onChange={e=>setText(e.target.value)} placeholder={t('typeMessage') as string} />
        <button className="px-3 py-1 rounded border" onClick={send}>{t('send')}</button>
      </div>
    </div>
  )
}
