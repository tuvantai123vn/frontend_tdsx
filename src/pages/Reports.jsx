import { useEffect, useState } from 'react';
import api from '../lib/api';
import DataTable from '../components/DataTable';

export default function Reports(){
  const [rows,setRows] = useState([]);
  const [start, setStart] = useState(()=>{ const d=new Date(); d.setDate(d.getDate()-((d.getDay()+6)%7)); return d.toISOString().slice(0,10); });
  useEffect(()=>{ (async()=>{ const r = await api.get('/reports/weekly', { params:{ start } }); setRows(r.data); })(); },[start]);

  function exportExcel(){ window.open(`${import.meta.env.VITE_API_URL || 'http://localhost:4000/api'}/reports/weekly.xlsx?start=${start}`, '_blank'); }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Báo cáo tuần</h1>
      <div className="flex items-center gap-2">
        <span>Từ thứ 2:</span>
        <input type="date" className="border rounded px-2 py-1" value={start} onChange={e=>setStart(e.target.value)} />
        <button className="px-3 py-1 rounded bg-black text-white" onClick={exportExcel}>Xuất Excel</button>
      </div>
      <DataTable rows={rows} />
    </div>
  );
}
