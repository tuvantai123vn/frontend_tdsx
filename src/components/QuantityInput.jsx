import { useState } from 'react';
import api from '../lib/api';

export default function QuantityInput({ orderId, planPer8h }){
  const [qty, setQty] = useState(0);
  const [warnEnabled, setWarnEnabled] = useState(true);
  const [msg, setMsg] = useState('');

  async function submit(){
    const today = new Date().toISOString().slice(0,10);
    const res = await api.post('/progress', { orderId, date: today, shift: 'ca1', qty });
    const exceeded = res.data.exceeded;
    if (exceeded && warnEnabled) setMsg('⚠️ Vượt sản lượng kế hoạch / 8h'); else setMsg('Đã lưu');
  }

  return (
    <div className="flex items-center gap-2">
      <input type="number" className="border rounded px-2 py-1 w-24" value={qty} onChange={e=>setQty(Number(e.target.value))} />
      <button onClick={submit} className="px-3 py-1 rounded bg-black text-white">Nhập</button>
      <label className="flex items-center gap-1 text-sm">
        <input type="checkbox" checked={warnEnabled} onChange={e=>setWarnEnabled(e.target.checked)} /> Cảnh báo vượt kế hoạch
      </label>
      {msg && <span className="text-sm">{msg}</span>}
    </div>
  );
}
