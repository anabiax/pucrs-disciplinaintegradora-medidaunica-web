import { useCallback, useEffect, useRef, useState } from 'react'
import { Alert } from '../components/Alert'
import { Button } from '../components/Button'
import { CodeCard } from '../components/CodeCard'
import { ComoMedir } from '../components/ComoMedir'
import { Header } from '../components/Header'
import { MeasureCard } from '../components/MeasureCard'
import { MedidasForm } from '../components/MedidasForm'
import { Modal } from '../components/Modal'
import { excluirMedidas, obterCodigo, obterMedidas } from '../api/medidas'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { formatarData } from '../utils/data'
import { tratarErroApi } from '../utils/erros'
import { CAMPOS_MEDIDAS } from '../utils/medidas'
import './Medidas.css'

/** A resposta do POST traz o código como texto; por segurança aceita também { codigo }. */
function extrairCodigo(codigo) {
  return typeof codigo === 'string' ? codigo : (codigo?.codigo ?? '')
}

/**
 * Tela única do app logado. Estados: 'carregando' | 'vazio' (formulário) |
 * 'salvo' (medidas + código) | 'erro' (falha ao carregar).
 */
export default function Medidas() {
  useTituloPagina('Minhas medidas')
  const [estado, setEstado] = useState('carregando')
  const [dados, setDados] = useState(null) // { medidas, codigo }
  const [erroCarga, setErroCarga] = useState('')
  const [aviso, setAviso] = useState('')
  const [formularioAberto, setFormularioAberto] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [erroExclusao, setErroExclusao] = useState('')
  const botaoCancelar = useRef(null)

  const carregar = useCallback(async () => {
    setEstado('carregando')
    setErroCarga('')

    let medidas
    try {
      medidas = await obterMedidas()
    } catch (erro) {
      const { mensagem, status } = tratarErroApi(erro)
      if (status === 404) {
        // 404 em /me/medidas = usuário ainda sem medidas: não é erro, mostra o formulário
        setDados(null)
        setEstado('vazio')
      } else {
        setErroCarga(mensagem)
        setEstado('erro')
      }
      return
    }

    try {
      const { codigo } = await obterCodigo()
      setDados({ medidas, codigo })
      setEstado('salvo')
    } catch (erro) {
      setErroCarga(tratarErroApi(erro).mensagem)
      setEstado('erro')
    }
  }, [])

  useEffect(() => {
    carregar()
  }, [carregar])

  function aoSalvar({ medidas, codigo }) {
    setAviso('')
    setDados({ medidas, codigo: extrairCodigo(codigo) })
    setEstado('salvo')
  }

  async function aoConflito(mensagem) {
    setFormularioAberto(false)
    await carregar()
    setAviso(mensagem || 'Você já possui medidas cadastradas.')
  }

  async function confirmarExclusao() {
    if (excluindo) return
    setExcluindo(true)
    setErroExclusao('')
    try {
      await excluirMedidas()
    } catch (erro) {
      const { mensagem, status } = tratarErroApi(erro)
      // 404 = já não existia: o resultado final é o mesmo
      if (status !== 404) {
        setErroExclusao(mensagem)
        setExcluindo(false)
        return
      }
    }
    setExcluindo(false)
    setModalAberto(false)
    setDados(null)
    setFormularioAberto(false)
    setEstado('vazio')
    setAviso('Suas medidas foram excluídas.')
  }

  function fecharModal() {
    if (excluindo) return
    setModalAberto(false)
    setErroExclusao('')
  }

  const medidas = dados?.medidas

  return (
    <div className="medidas-pagina">
      <Header />
      <main className="medidas-pagina__conteudo">
        <div className="medidas-pagina__topo">
          <h1>{estado === 'salvo' ? 'Meu código de acesso' : 'Minhas medidas'}</h1>
          <p>
            {estado === 'salvo'
              ? 'Informe este código no checkout das lojas parceiras para compartilhar suas medidas.'
              : 'Informe suas medidas em centímetros. Você pode excluí-las quando quiser.'}
          </p>
        </div>

        {aviso && (
          <div className="medidas-pagina__aviso">
            <Alert tipo="info">{aviso}</Alert>
          </div>
        )}

        {estado === 'carregando' && (
          <p className="medidas-pagina__carregando" role="status">
            Carregando suas medidas…
          </p>
        )}

        {estado === 'erro' && (
          <div className="medidas-pagina__erro">
            <Alert tipo="erro">{erroCarga}</Alert>
            <Button variant="secondary" onClick={carregar}>
              Tentar novamente
            </Button>
          </div>
        )}

        {estado === 'vazio' && !formularioAberto && (
          <section className="medidas-pagina__vazio" aria-labelledby="vazio-titulo">
            <h2 id="vazio-titulo">Você ainda não cadastrou suas medidas</h2>
            <p>Cadastre uma vez e receba um código para usar em qualquer loja parceira.</p>
            <Button onClick={() => setFormularioAberto(true)}>Cadastrar minhas medidas</Button>
          </section>
        )}

        {estado === 'vazio' && formularioAberto && (
          <div className="medidas-pagina__grade">
            <MedidasForm aoSalvar={aoSalvar} aoConflito={aoConflito} />
            <ComoMedir />
          </div>
        )}

        {estado === 'salvo' && medidas && (
          <>
            <CodeCard codigo={dados.codigo} />
            <section className="medidas-salvas" aria-labelledby="medidas-salvas-titulo">
              <div className="medidas-salvas__cabecalho">
                <h2 id="medidas-salvas-titulo">Minhas medidas</h2>
                <p>Atualizado em {formatarData(medidas.atualizadoEm ?? medidas.criadoEm)}</p>
              </div>
              <div className="medidas-salvas__grade">
                {CAMPOS_MEDIDAS.map((campo) => (
                  <MeasureCard
                    key={campo.name}
                    rotulo={campo.rotuloCurto ?? campo.label}
                    unidade={campo.unidade}
                    valor={medidas[campo.name]}
                  />
                ))}
              </div>
              <Button variant="danger-soft" onClick={() => setModalAberto(true)}>
                Excluir medidas
              </Button>
            </section>
          </>
        )}
      </main>

      {modalAberto && (
        <Modal
          titulo="Excluir minhas medidas?"
          descricao={
            <>
              Esta ação é definitiva. Suas medidas serão apagadas e o código{' '}
              <strong>{dados?.codigo}</strong> deixará de funcionar nas lojas.
            </>
          }
          aoFechar={fecharModal}
          focoInicialRef={botaoCancelar}
        >
          {erroExclusao && (
            <div className="modal__erro">
              <Alert tipo="erro">{erroExclusao}</Alert>
            </div>
          )}
          <div className="modal__acoes">
            <button
              ref={botaoCancelar}
              type="button"
              className="btn btn--secondary"
              onClick={fecharModal}
              disabled={excluindo}
            >
              <span>Cancelar</span>
            </button>
            <Button variant="danger" onClick={confirmarExclusao} loading={excluindo}>
              {excluindo ? 'Excluindo…' : 'Sim, excluir'}
            </Button>
          </div>
        </Modal>
      )}
    </div>
  )
}
