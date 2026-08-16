import React, { useState } from 'react'
import employees from '../data/employees.json'
import styles from '../styles/Page.module.css'

export default function Employees(){
  const [q, setQ] = useState('')
  const list = employees.filter(e=> (e.name+e.role+e.department+e.email).toLowerCase().includes(q.toLowerCase()))
  return (
    <div>
      <h2>Employees</h2>
      <div className={styles.card}>
        <input placeholder="Search employees" value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <table className={styles.table}>
        <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Email</th></tr></thead>
        <tbody>
          {list.map((e,i)=>(<tr key={i}><td>{e.name}</td><td>{e.role}</td><td>{e.department}</td><td>{e.email}</td></tr>))}
        </tbody>
      </table>
    </div>
  )
}
