
import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Login(){
  const { login, register } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [mode, setMode] = useState('login')

  const submit = async (e) => {
    e.preventDefault()
    if(mode==='login'){ await login(email, password) }
    else { await register(email, password, name) }
  }

  return (
    <section className="max-w-md mx-auto card">
      <h1 className="text-2xl font-bold text-seagreen-700">{mode==='login'?'Connexion':'Créer un compte'}</h1>
      <form onSubmit={submit} className="space-y-3 mt-3">
        {mode==='register' && <input className="input" placeholder="Nom à afficher" value={name} onChange={e=>setName(e.target.value)} />}
        <input className="input" placeholder="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="input" placeholder="Mot de passe" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="btn" type="submit">{mode==='login'?'Se connecter':'S’inscrire'}</button>
      </form>
      <button className="mt-3 underline" onClick={()=>setMode(mode==='login'?'register':'login')}>
        {mode==='login'?'Pas de compte ? Inscrivez-vous':'Déjà inscrit ? Connectez-vous'}
      </button>
    </section>
  )
}
