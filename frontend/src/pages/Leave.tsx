import React, { useState } from 'react'
import leaveData from '../data/leave.json'
import styles from '../styles/Page.module.css'

export default function Leave(){
  const [requests, setRequests] = useState(leaveData)
  const [form, setForm] = useState({ type:'Vacation', from:'', to:'', reason:'' })

  function submit(e: React.FormEvent){
    e.preventDefault()
    setRequests(prev=>[...prev,{ id:Date.now(), ...form, status:'Pending' }])
    setForm({ type:'Vacation', from:'', to:'', reason:'' })
  }

  return (
    <div>
      <h2>Leave</h2>
      <div>
        <h3>Leave Requests</h3>
        <table className={styles.table}>
          <thead><tr><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Status</th></tr></thead>
          <tbody>
            {requests.map(r=> (
              <tr key={r.id}><td>{r.type}</td><td>{r.from}</td><td>{r.to}</td><td>{r.days}</td><td>{r.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.card}>
        <h3>Request Leave</h3>
        <form onSubmit={submit} className={styles.form}>
          <label>Type<select value={form.type} onChange={e=>setForm(f=>({...f,type:e.target.value}))}><option>Vacation</option><option>Sick</option></select></label>
          <label>From<input value={form.from} onChange={e=>setForm(f=>({...f,from:e.target.value}))} required/></label>
          <label>To<input value={form.to} onChange={e=>setForm(f=>({...f,to:e.target.value}))} required/></label>
          <label>Reason<textarea value={form.reason} onChange={e=>setForm(f=>({...f,reason:e.target.value}))} /></label>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}
