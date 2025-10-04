
import '../styles/globals.css'
import { AuthProvider } from '../context/AuthContext'
import Navbar from '../components/Navbar'

export default function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <div className="min-h-screen leaf-bg">
        <Navbar />
        <main className="max-w-5xl mx-auto px-4 py-6">
          <Component {...pageProps} />
        </main>
      </div>
    </AuthProvider>
  )
}
