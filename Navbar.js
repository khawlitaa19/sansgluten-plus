
import Link from 'next/link'
import { useAuth } from '../context/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth();
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-seagreen-600 font-bold text-xl">SansGluten+</Link>
        <nav className="flex gap-4 items-center">
          <Link href="/foods">Aliments</Link>
          <Link href="/recipes">Recettes</Link>
          <Link href="/shop">Ma Boutique</Link>
          <Link href="/community">Communauté</Link>
          {!user ? (
            <Link className="btn" href="/login">Connexion</Link>
          ) : (
            <>
              <Link href={`/profile/${user.uid}`}>{user.displayName || 'Mon profil'}</Link>
              <button className="btn" onClick={logout}>Se déconnecter</button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
