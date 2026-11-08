import { Link } from 'react-router-dom'
import { Logo } from '../components/Logo'
import { useTituloPagina } from '../hooks/useTituloPagina'
import './NotFound.css'

export default function NotFound() {
  useTituloPagina('Página não encontrada')
  return (
    <main className="nao-encontrada">
      <Logo />
      <h1>Página não encontrada</h1>
      <p>O endereço que você acessou não existe ou foi movido.</p>
      <Link to="/" className="nao-encontrada__link">
        Voltar para o início
      </Link>
    </main>
  )
}
