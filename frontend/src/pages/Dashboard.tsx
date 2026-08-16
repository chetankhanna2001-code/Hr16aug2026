import React from 'react'
import announcements from '../data/announcements.json'
import styles from '../styles/Page.module.css'

export default function Dashboard(){
  return (
    <div>
      <h2>Dashboard</h2>
      <div className={styles.card}>
        <h3>Welcome back</h3>
        <p>Here's a quick summary of your HR overview.</p>
      </div>
      <div className={styles.tiles}>
        <div className={styles.tile}><strong>Leave Balance</strong><div>12 days</div></div>
        <div className={styles.tile}><strong>Pending Requests</strong><div>2</div></div>
        <div className={styles.tile}><strong>Next Payday</strong><div>2026-09-01</div></div>
      </div>
      <section>
        <h3>Recent Announcements</h3>
        <ul>
          {announcements.map((a,i)=>(<li key={i}><strong>{a.title}</strong> — {a.date}<div>{a.body}</div></li>))}
        </ul>
      </section>
    </div>
  )
}
