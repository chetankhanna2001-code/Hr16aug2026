import React, { useState, useEffect, useRef } from 'react'
import styles from './ChatPopup.module.css'

type Message = { role: 'user' | 'assistant' | 'system'; content: string };

export default function ChatPopup(){
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: "Hi, I'm your HR assistant. Ask me about leave, payroll, or policies." }])
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(()=>{ if(open) inputRef.current?.focus() },[open])
  useEffect(()=>{ listRef.current?.scrollTo({top: listRef.current.scrollHeight, behavior:'smooth'}) },[messages,open])

  async function send(){
    if(!text.trim()) return
    const userMsg: Message = { role: 'user', content: text.trim() }
    const newHistory = [...messages, userMsg]
    setMessages(newHistory)
    setText('')
    setTyping(true)

    try{
      const res = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type':'application/json' },
        body: JSON.stringify({ message: userMsg.content, history: newHistory })
      })
      const data = await res.json()
      const reply: Message = { role: 'assistant', content: data.reply }
      setMessages(prev=>[...prev, reply])
    }catch(err){
      setMessages(prev=>[...prev, { role:'assistant', content: 'Error contacting server.' }])
    }finally{ setTyping(false) }
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>){ if(e.key==='Enter') send() }

  return (
    <div>
      <button className={styles.launcher} onClick={()=>setOpen(v=>!v)}>Ask HR</button>
      {open && (
        <div className={styles.window} role="dialog">
          <div className={styles.title}>Ask HR <button className={styles.close} onClick={()=>setOpen(false)}>×</button></div>
          <div className={styles.list} ref={listRef}>
            {messages.map((m,i)=> (
              <div key={i} className={m.role==='user'?styles.user:styles.assistant}>{m.content}</div>
            ))}
            {typing && <div className={styles.assistant}>Typing...</div>}
          </div>
          <div className={styles.inputRow}>
            <input ref={inputRef} value={text} onChange={e=>setText(e.target.value)} onKeyDown={onKey} placeholder="Ask a question" />
            <button onClick={send}>Send</button>
          </div>
        </div>
      )}
    </div>
  )
}
