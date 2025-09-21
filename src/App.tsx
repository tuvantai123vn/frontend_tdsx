import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Dashboard from './routes/Dashboard'
import ProductionGrid from './routes/ProductionGrid'
import MaterialsGrid from './routes/MaterialsGrid'
import Reports from './routes/Reports'
import LangSwitcher from './components/LangSwitcher'
import ThemeToggle from './components/ThemeToggle'
import './styles/index.css'
import './lib/i18n'
import { ThemeProvider } from './lib/theme'

export default function App(){
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen flex">
          <aside className="w-56 border-r p-4 space-y-3">
            <div className="text-xl font-bold">QLSX</div>
            <nav className="flex flex-col gap-2">
              <Link to="/">Dashboard</Link>
              <Link to="/production">Tiến độ</Link>
              <Link to="/materials">Mua liệu</Link>
              <Link to="/reports">Báo cáo</Link>
            </nav>
            <div className="flex gap-2 items-center pt-4">
              <LangSwitcher />
              <ThemeToggle />
            </div>
          </aside>
          <main className="flex-1 p-6">
            <Routes>
              <Route path="/" element={<Dashboard/>} />
              <Route path="/production" element={<ProductionGrid/>} />
              <Route path="/materials" element={<MaterialsGrid/>} />
              <Route path="/reports" element={<Reports/>} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}
