import React, { useEffect, useState } from 'react'
import api from '../services/api'

export default function Home(){
  const [msg, setMsg] = useState('Carregando...')

  useEffect(()=>{
    api.get('/health')
      .then(r => setMsg(r.data.message))
      .catch(()=> setMsg('API indisponível'))
  },[])

  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">MonTTec</h1>
      <p className="text-gray-700">{msg}</p>
    </main>
  )
}
