import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Leave from './pages/Leave'
import Employees from './pages/Employees'
import Policies from './pages/Policies'
import styles from './styles/App.module.css'
import ChatPopup from './components/ChatPopup'

export default function App() {
  return (
    <div className={styles.app}>
      <aside className={styles.sidebar}>
        <div className={styles.header}>PeopleHub — HR Portal</div>
        <nav>
          <ul>
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/leave">Leave</Link></li>
            <li><Link to="/employees">Employees</Link></li>
            <li><Link to="/policies">Policies</Link></li>
          </ul>
        </nav>
      </aside>
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/leave" element={<Leave />} />
          <Route path="/employees" element={<Employees />} />
          <Route path="/policies" element={<Policies />} />
        </Routes>
      </main>
      <ChatPopup />
    </div>
  )
}
