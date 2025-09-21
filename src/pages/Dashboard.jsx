import { useEffect, useMemo, useState } from 'react';
import { useOrders } from '../store/orders';
import FilterBar from '../components/FilterBar';
import StatCards from '../components/StatCards';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Dashboard(){
  const { t } = useTranslation();
  const { orders, fetch } = useOrders();
  const [from, setFrom] = useState(new Date().toISOString().slice(0,10));
  useEffect(()=>{ fetch(from); }, [from]);
  const stats = useMemo(()=>[
    { title: t('stats.orders'), value: orders.length },
    { title: t('stats.planAvg'), value: Math.round((orders.reduce((a,b)=>a+(b.planPer8h||0),0) / (orders.length||1))) },
    { title: t('stats.dueToday'), value: orders.filter(o=>o.dueDate===from).length },
    { title: t('stats.depts'), value: new Set(orders.map(o=>o.dept)).size }
  ],[orders,from]);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{t('nav.dashboard')}</h1>
      <FilterBar onChange={setFrom} />
      <StatCards stats={stats} />
      <div className="rounded-2xl border p-3">
        <div className="font-medium mb-2">{t('orders.title')}</div>
        <div className="grid gap-2">
          {orders.map(o=> (
            <Link key={o.id} to={`/orders/${o.id}`} className="p-3 rounded border hover:bg-gray-50 dark:hover:bg-zinc-800 flex justify-between">
              <div>
                <div className="font-medium">{o.id} — {o.itemCode}</div>
                <div className="text-xs text-gray-500">{t('orders.dept')}: {o.dept} • {t('orders.due')}: {o.dueDate}</div>
              </div>
              <div className="text-sm">{t('orders.plan8h')}: <b>{o.planPer8h}</b></div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
