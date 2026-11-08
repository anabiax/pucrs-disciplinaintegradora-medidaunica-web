import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { AuthLayout } from '../components/AuthLayout'
import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { useAuth } from '../auth/useAuth'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { tratarErroApi } from '../utils/erros'
import { validarLogin } from '../utils/validacao'

export default function Login() {
  useTituloPagina('Entrar')
  const { autenticado, entrar, aviso: avisoSessao } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [valores, setValores] = useState({ email: location.state?.email ?? '', senha: '' })
  const [erros, setErros] = useState({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  const destino = location.state?.from?.pathname || '/medidas'
  // aviso vindo do cadastro (sucesso) ou da sessão encerrada (expirada)
  const avisoSucesso = location.state?.aviso
  const avisoInfo = avisoSessao

  if (autenticado) return <Navigate to={destino} replace />

  function alterar(evento) {
    const { name, value } = evento.target
    setValores((atual) => ({ ...atual, [name]: value }))
    if (erros[name]) setErros((atual) => ({ ...atual, [name]: '' }))
  }

  function aoSair(evento) {
    const { name } = evento.target
    const erro = validarLogin(valores)[name] ?? ''
    setErros((atual) => ({ ...atual, [name]: erro }))
  }

  async function enviar(evento) {
    evento.preventDefault()
    if (enviando) return
    setErroGeral('')
    const encontrados = validarLogin(valores)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) {
      evento.target.elements[Object.keys(encontrados)[0]]?.focus()
      return
    }

    setEnviando(true)
    try {
      await entrar(valores.email.trim(), valores.senha)
      navigate(destino, { replace: true })
    } catch (erro) {
      const { mensagem, errosPorCampo, status } = tratarErroApi(erro)
      setErros((atual) => ({ ...atual, ...errosPorCampo }))
      if (status === 401) setErroGeral('E-mail ou senha incorretos.')
      else if (Object.keys(errosPorCampo).length === 0) setErroGeral(mensagem)
      setEnviando(false)
    }
  }

  return (
    <AuthLayout
      titulo={
        <>
          Suas medidas, <span className="auth__destaque">um só código</span>, todas as lojas.
        </>
      }
      texto="Cadastre uma vez e informe seu código no checkout de qualquer e-commerce parceiro."
      beneficios={[
        'Sem digitar medidas a cada compra',
        'Você controla e pode excluir seus dados',
        'Menos trocas e devoluções',
      ]}
    >
      <div className="auth__cabecalho">
        <h1>Entrar</h1>
        <p>Acesse sua conta para ver suas medidas.</p>
      </div>

      {avisoSucesso && (
        <div className="auth__aviso">
          <Alert tipo="sucesso">{avisoSucesso}</Alert>
        </div>
      )}
      {avisoInfo && (
        <div className="auth__aviso">
          <Alert tipo="info">{avisoInfo}</Alert>
        </div>
      )}
      {erroGeral && (
        <div className="auth__aviso">
          <Alert tipo="erro">{erroGeral}</Alert>
        </div>
      )}

      <form className="auth__formulario" onSubmit={enviar} noValidate>
        <Input
          label="E-mail"
          name="email"
          type="email"
          autoComplete="email"
          value={valores.email}
          onChange={alterar}
          onBlur={aoSair}
          error={erros.email}
          placeholder="voce@email.com"
          required
        />
        <Input
          label="Senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          value={valores.senha}
          onChange={alterar}
          onBlur={aoSair}
          error={erros.senha}
          required
        />
        <Button type="submit" full loading={enviando}>
          {enviando ? 'Entrando…' : 'Entrar'}
        </Button>
      </form>

      <p className="auth__rodape">
        Ainda não tem conta? <Link to="/cadastro">Criar conta</Link>
      </p>
    </AuthLayout>
  )
}
