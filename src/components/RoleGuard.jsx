import { useAuth } from '../store/auth';
export default function RoleGuard({ allow, children }){
  const role = useAuth(s=>s.role);
  if (!allow(role)) return <div className="p-6 text-red-600">Bạn không có quyền truy cập</div>;
  return <>{children}</>;
}
