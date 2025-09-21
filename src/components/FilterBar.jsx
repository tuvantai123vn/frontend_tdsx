import React from 'react';
export default function FilterBar({ onChange }){
  const [date, setDate] = React.useState(()=> new Date().toISOString().slice(0,10));
  React.useEffect(()=>{ onChange(date); }, [date]);
  return (
    <div className="flex items-center gap-3">
      <label className="text-sm">Từ ngày</label>
      <input type="date" className="border rounded px-2 py-1" value={date} onChange={e=>setDate(e.target.value)} />
    </div>
  );
}
