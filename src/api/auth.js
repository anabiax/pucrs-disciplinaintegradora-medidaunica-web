import { api } from './client'

export async function cadastrar({ nome, email, senha }) {
  const { data } = await api.post('/auth/cadastro', { nome, email, senha }, { publica: true })
  return data
}

/** Retorna { token, expiraEm }. */
export async function login({ email, senha }) {
  const { data } = await api.post('/auth/login', { email, senha }, { publica: true })
  return data
}

export async function logout() {
  await api.post('/auth/logout')
}
