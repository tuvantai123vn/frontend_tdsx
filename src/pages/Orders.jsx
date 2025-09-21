import { useEffect } from 'react';
import { useOrders } from '../store/orders';
import DataTable from '../components/DataTable';
import { useTranslation } from 'react-i18next';

export default function Orders(){
  const { t } = useTranslation();
  const { orders, fetch } = useOrders();
  useEffect(()=>{ fetch(); },[]);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">{t('orders.all')}</h1>
      <DataTable rows={orders} />
    </div>
  );
}
