import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../lib/api';
import QuantityInput from '../components/QuantityInput';
import { useAuth } from '../store/auth';
import { canEdit } from '../lib/auth';

export default function OrderDetail(){
  const { id } = useParams();
  const [order,setOrder] = useState();
  const role = useAuth(s=>s.role);
  useEffect(()=>{ (async()=>{ const r = await api.get(`/orders/${id}`); setOrder(r.data); })(); },[id]);
  if (!order) return null;
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">{order.id} — {order.itemCode}</h1>
      <div className="text-sm text-gray-600 dark:text-gray-300">Khách: {order.customer} • Bộ phận: {order.dept} • Hạn: {order.dueDate}</div>
      <div className="rounded-2xl border p-3">
        <div className="font-medium mb-2">Nhập sản lượng / 8h (kế hoạch: {order.planPer8h})</div>
        {canEdit(role) ? <QuantityInput orderId={order.id} planPer8h={order.planPer8h} /> : <div className="text-red-600">Bạn không có quyền chỉnh sửa</div>}
      </div>
      <div className="rounded-2xl border p-3">
        <div className="font-medium mb-2">Lịch sử</div>
        <ul className="text-sm list-disc pl-5">
          {(order.histories||[]).map((h)=> (
            <li key={h.id}>{h.date} {h.shift}: +{h.qty} bởi {h.user}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
