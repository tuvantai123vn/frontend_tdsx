import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  vi: { translation: {
    'login.title':'Đăng nhập','login.username':'Tài khoản','login.password':'Mật khẩu','login.submit':'Vào hệ thống',
    'nav.dashboard':'Bảng điều khiển',
    'stats.orders':'Số đơn cần hoàn thành','stats.planAvg':'Kế hoạch /8h (TB)','stats.dueToday':'Đến hạn (hôm nay)','stats.depts':'Bộ phận',
    'orders.title':'Đơn hàng','orders.all':'Tất cả đơn hàng','orders.dept':'Bộ phận','orders.due':'Hạn','orders.plan8h':'Kế hoạch/8h'
  }},
  en: { translation: {
    'login.title':'Sign in','login.username':'Username','login.password':'Password','login.submit':'Sign in',
    'nav.dashboard':'Dashboard',
    'stats.orders':'Orders due','stats.planAvg':'Plan /8h (avg)','stats.dueToday':'Due today','stats.depts':'Departments',
    'orders.title':'Orders','orders.all':'All orders','orders.dept':'Dept','orders.due':'Due','orders.plan8h':'Plan/8h'
  }},
  zh: { translation: {
    'login.title':'登入','login.username':'帳號','login.password':'密碼','login.submit':'進入系統',
    'nav.dashboard':'儀表板',
    'stats.orders':'待完成訂單','stats.planAvg':'計畫/8h(平均)','stats.dueToday':'今日到期','stats.depts':'部門',
    'orders.title':'訂單','orders.all':'全部訂單','orders.dept':'部門','orders.due':'到期','orders.plan8h':'計畫/8h'
  }}
};

i18n.use(initReactI18next).init({ resources, lng: localStorage.getItem('lng')||'vi', fallbackLng:'vi', interpolation:{ escapeValue:false } });
export default i18n;
