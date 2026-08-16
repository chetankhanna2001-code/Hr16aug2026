import React, { useState } from 'react'
import policies from '../data/policies.json'
import styles from '../styles/Page.module.css'

export default function Policies(){
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div>
      <h2>Policies</h2>
      <div>
        {policies.map((p,i)=> (
          <div key={i} className={styles.card}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <strong>{p.title}</strong>
              <button onClick={()=>setOpen(open===i?null:i)}>{open===i? '–' : '+'}</button>
            </div>
            {open===i && <div style={{marginTop:8}}>{p.body}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
