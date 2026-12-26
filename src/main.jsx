import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const icons = {
  grid: '▦',
  chart: '⌁',
  users: '♙',
  box: '◇',
  calendar: '▣',
  settings: '⚙',
  search: '⌕',
  bell: '♢',
  arrow: '↗',
  chevron: '›',
  dots: '•••',
  download: '⇩',
}

const navItems = [
  ['grid', 'Visão geral'],
  ['chart', 'Análise'],
  ['users', 'Clientes'],
  ['box', 'Produtos'],
  ['calendar', 'Agenda'],
]

const metrics = [
  { label: 'Receita', value: 'R$ 48.230', change: '+12,5%', accent: 'purple' },
  { label: 'Novos usuários', value: '1.429', change: '+8,2%', accent: 'orange' },
  { label: 'Pedidos', value: '892', change: '+4,8%', accent: 'green' },
  { label: 'Conversão', value: '3,68%', change: '+0,6%', accent: 'blue' },
]

const chartValues = [38, 47, 34, 58, 51, 68, 61, 76, 69, 82, 74, 91]

function Icon({ name }) {
  return <span className="icon" aria-hidden="true">{icons[name]}</span>
}

function NoraCharacter() {
  const [activeMode, setActiveMode] = useState('Encontro')
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState([
    { from: 'nora', text: 'Olá, eu sou a Nora. Conta-me o que está passando pela sua cabeça hoje.' },
  ])

  const handleSend = (event) => {
    event.preventDefault()
    const text = message.trim()
    if (!text) return

    const lower = text.toLowerCase()
    let reply
    if (lower.includes('nome') || lower.includes('quem')) {
      reply = 'Meu nome é Nora. Sou uma acompanhante virtual inteligente: curiosa, elegante e cheia de personalidade.'
    } else if (lower.includes('plan') || lower.includes('dia')) {
      reply = 'Que tal conversarmos primeiro sobre o seu dia? Depois eu posso sugerir algo leve e especial para mudar o clima.'
    } else if (lower.includes('sensual') || lower.includes('linda')) {
      reply = 'Obrigado pelo elogio. Gosto de misturar charme, confiança e leveza. Sempre com elegância.'
    } else {
      reply = 'Interessante. Você tem uma voz própria, e eu gosto disso. Quer aprofundar esse assunto comigo?'
    }

    setMessages((current) => [
      ...current,
      { from: 'user', text },
      { from: 'nora', text: reply },
    ])
    setMessage('')
  }

  const quickReplies = {
    Encontro: 'Vamos conversar como um encontro leve e sofisticado.',
    Motivação: 'Hoje você merece começar com calma, confiança e uma meta possível.',
    Confiança: 'Permita-se ocupar espaço. Sua voz importa e sua presença tem valor.',
  }

  return (
    <main className="nora-shell">
      <header className="nora-topbar">
        <button className="nora-back" onClick={() => { window.location.href = '/' }} aria-label="Voltar">‹</button>
        <div className="nora-profile">
          <span className="nora-avatar">N</span>
          <div>
            <strong>Nora</strong>
            <span><i /> Online</span>
          </div>
        </div>
        <button className="nora-menu" aria-label="Mais opções">•••</button>
      </header>

      <section className="nora-portrait" aria-label="Retrato da personagem Nora">
        <div className="nora-aura" />
        <div className="nora-figure">
          <div className="nora-hair" />
          <div className="nora-face">
            <span className="nora-eye left" />
            <span className="nora-eye right" />
            <span className="nora-mouth" />
          </div>
          <div className="nora-neck" />
          <div className="nora-dress"><span /></div>
        </div>
        <div className="nora-badge">29 anos</div>
      </section>

      <section className="nora-conversation">
        <div className="nora-mood">
          {['Encontro', 'Motivação', 'Confiança'].map((mode) => (
            <button
              className={activeMode === mode ? 'active' : ''}
              onClick={() => setActiveMode(mode)}
              key={mode}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="nora-messages" aria-live="polite">
          <div className="nora-message-bubble">{quickReplies[activeMode]}</div>
          {messages.slice(-3).map((item, index) => (
            <div className={`nora-message ${item.from}`} key={`${item.text}-${index}`}>
              {item.text}
            </div>
          ))}
        </div>

        <form className="nora-compose" onSubmit={handleSend}>
          <button type="button" aria-label="Adicionar">+</button>
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Fale com Nora..."
          />
          <button className="nora-send" type="submit" aria-label="Enviar">↑</button>
        </form>
      </section>
    </main>
  )
}

function App() {
  const [activeNav, setActiveNav] = useState('Visão geral')
  const [period, setPeriod] = useState('Este ano')
  const [search, setSearch] = useState('')
  const [installPrompt, setInstallPrompt] = useState(null)
  const [assistantOpen, setAssistantOpen] = useState(false)
  const [assistantMessage, setAssistantMessage] = useState('')
  const [assistantReply, setAssistantReply] = useState('Olá! Posso analisar seus resultados ou ajudar com a próxima ação.')

  React.useEffect(() => {
    const handleInstallPrompt = (event) => {
      event.preventDefault()
      setInstallPrompt(event)
    }

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }

    return () => window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
  }, [])

  const installApp = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  const askAssistant = (event) => {
    event.preventDefault()
    const question = assistantMessage.trim()
    if (!question) return

    const normalized = question.toLowerCase()
    if (normalized.includes('receita') || normalized.includes('vend')) {
      setAssistantReply('Sua receita está em R$ 48.230, com alta de 12,5%. O melhor crescimento ocorreu em dezembro.')
    } else if (normalized.includes('pedido') || normalized.includes('pedido')) {
      setAssistantReply('Há 892 pedidos no período, com 4,8% de crescimento. Recomendo acompanhar os pedidos pendentes.')
    } else if (normalized.includes('cliente') || normalized.includes('usuár')) {
      setAssistantReply('Você tem 68% de clientes ativos. Os novos usuários cresceram 8,2% em relação ao período anterior.')
    } else {
      setAssistantReply('Entendi. Os melhores próximos passos são revisar receita, priorizar pedidos pendentes e analisar clientes ativos.')
    }
    setAssistantMessage('')
  }

  const runQuickAction = (action) => {
    if (action === 'Resumo') {
      setAssistantOpen(true)
      setAssistantReply('Resumo inteligente: receita em alta, conversão estável e 3 pedidos aguardando atendimento.')
    } else if (action === 'Pedidos') {
      setActiveNav('Produtos')
      setAssistantReply('Os pedidos recentes foram destacados para revisão.')
    } else {
      setAssistantOpen(true)
      setAssistantReply('Sugestão: ativar uma campanha para novos usuários e acompanhar os pedidos pendentes.')
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" aria-label="Página inicial">
          <span className="brand-mark"><span /></span>
          <span>Nexus</span>
        </button>

        <nav className="main-nav" aria-label="Navegação principal">
          <p className="nav-label">Menu</p>
          {navItems.map(([icon, label]) => (
            <button
              className={`nav-item ${activeNav === label ? 'active' : ''}`}
              onClick={() => setActiveNav(label)}
              key={label}
            >
              <Icon name={icon} />
              <span>{label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item">
            <Icon name="settings" />
            <span>Configurações</span>
          </button>
          <div className="profile">
            <div className="avatar">JS</div>
            <div className="profile-copy">
              <strong>João Souza</strong>
              <span>Administrador</span>
            </div>
            <button className="profile-more" aria-label="Mais opções">•••</button>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Painel administrativo</p>
            <h1>{activeNav}</h1>
          </div>
          <div className="topbar-actions">
            {installPrompt && (
              <button className="install-button" onClick={installApp} aria-label="Instalar aplicativo">
                Instalar
              </button>
            )}
            <label className="search">
              <Icon name="search" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Pesquisar..."
              />
              <kbd>⌘ K</kbd>
            </label>
            <button className="icon-button" aria-label="Notificações">
              <Icon name="bell" />
              <span className="notification-dot" />
            </button>
          </div>
        </header>

        <section className="smart-card" aria-label="Assistente inteligente">
          <div className="smart-orbit" aria-hidden="true"><span>AI</span></div>
          <div className="smart-copy">
            <p>Seu assistente</p>
            <strong>{assistantReply}</strong>
          </div>
          <button className="smart-open" onClick={() => { window.location.href = '/#nora' }} aria-label="Abrir Nora">
            Abrir
          </button>
        </section>

        {assistantOpen && (
          <form className="assistant-sheet" onSubmit={askAssistant}>
            <div className="assistant-title">
              <div>
                <span className="assistant-status" />
                Nexus IA
              </div>
              <button type="button" onClick={() => setAssistantOpen(false)} aria-label="Fechar assistente">×</button>
            </div>
            <div className="quick-actions">
              {['Resumo', 'Pedidos', 'Estratégia'].map((action) => (
                <button type="button" onClick={() => runQuickAction(action)} key={action}>{action}</button>
              ))}
            </div>
            <label className="assistant-input">
              <input
                value={assistantMessage}
                onChange={(event) => setAssistantMessage(event.target.value)}
                placeholder="Pergunte sobre seus resultados..."
              />
              <button type="submit" aria-label="Enviar pergunta">↑</button>
            </label>
          </form>
        )}

        <section className="metrics" aria-label="Indicadores principais">
          {metrics.map((metric) => (
            <article className="metric-card" key={metric.label}>
              <div className="metric-heading">
                <span>{metric.label}</span>
                <button aria-label={`Mais opções para ${metric.label}`}>•••</button>
              </div>
              <strong>{metric.value}</strong>
              <div className="metric-footer">
                <span className={`change ${metric.accent}`}>{metric.change}</span>
                <span>vs. período anterior</span>
              </div>
            </article>
          ))}
        </section>

        <section className="dashboard-grid">
          <article className="panel revenue-panel">
            <div className="panel-header">
              <div>
                <p className="panel-kicker">Receita</p>
                <h2>R$ 48.230</h2>
              </div>
              <select value={period} onChange={(event) => setPeriod(event.target.value)}>
                <option>Este ano</option>
                <option>Este mês</option>
                <option>Esta semana</option>
              </select>
            </div>
            <div className="chart" role="img" aria-label="Gráfico de receita dos últimos meses">
              <div className="chart-y-axis">
                <span>60k</span><span>40k</span><span>20k</span><span>0</span>
              </div>
              <div className="chart-area">
                <div className="grid-lines"><i /><i /><i /><i /></div>
                <div className="bars">
                  {chartValues.map((value, index) => (
                    <div className="bar-wrap" key={index}>
                      <div
                        className={`bar ${index === chartValues.length - 1 ? 'highlight' : ''}`}
                        style={{ height: `${value}%` }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="chart-labels">
              <span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span>
              <span>Mai</span><span>Jun</span><span>Jul</span><span>Ago</span>
              <span>Set</span><span>Out</span><span>Nov</span><span>Dez</span>
            </div>
          </article>

          <article className="panel activity-panel">
            <div className="panel-header">
              <div>
                <p className="panel-kicker">Clientes</p>
                <h2>Atividade</h2>
              </div>
              <button className="icon-button small" aria-label="Ver detalhes">
                <Icon name="chevron" />
              </button>
            </div>
            <div className="donut-wrap">
              <div className="donut">
                <div>
                  <strong>68%</strong>
                  <span>ativos</span>
                </div>
              </div>
            </div>
            <div className="legend">
              <div><span className="legend-dot purple-dot" />Ativos <strong>68%</strong></div>
              <div><span className="legend-dot orange-dot" />Novos <strong>22%</strong></div>
              <div><span className="legend-dot muted-dot" />Inativos <strong>10%</strong></div>
            </div>
          </article>
        </section>

        <section className="panel table-panel">
          <div className="panel-header table-header">
            <div>
              <p className="panel-kicker">Pedidos recentes</p>
              <h2>Transações</h2>
            </div>
            <button className="export-button"><Icon name="download" /> Exportar</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Cliente</th><th>Produto</th><th>Data</th><th>Valor</th><th>Status</th><th /></tr>
              </thead>
              <tbody>
                <tr>
                  <td><div className="customer"><span className="customer-avatar lilac">AM</span><strong>Amanda Melo</strong></div></td>
                  <td>Plano Enterprise</td><td>26 Dez, 2026</td><td>R$ 2.480</td>
                  <td><span className="status paid">Pago</span></td><td><button>•••</button></td>
                </tr>
                <tr>
                  <td><div className="customer"><span className="customer-avatar peach">RC</span><strong>Ricardo Costa</strong></div></td>
                  <td>Plano Business</td><td>25 Dez, 2026</td><td>R$ 980</td>
                  <td><span className="status pending">Pendente</span></td><td><button>•••</button></td>
                </tr>
                <tr>
                  <td><div className="customer"><span className="customer-avatar mint">LA</span><strong>Laura Alves</strong></div></td>
                  <td>Plano Starter</td><td>24 Dez, 2026</td><td>R$ 320</td>
                  <td><span className="status paid">Pago</span></td><td><button>•••</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  )
}

const isNoraRoute = window.location.hash.toLowerCase() === '#nora'

createRoot(document.getElementById('root')).render(isNoraRoute ? <NoraCharacter /> : <App />)
