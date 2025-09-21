import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Reports from './pages/Reports';

export default createBrowserRouter([
  { path: '/login', element: <Login/> },
  { path: '/', element: <App/>, children: [
    { index: true, element: <Dashboard/> },
    { path: 'orders', element: <Orders/> },
    { path: 'orders/:id', element: <OrderDetail/> },
    { path: 'reports', element: <Reports/> },
  ]}
]);
