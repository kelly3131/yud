import { useMemo, useState, type FormEvent } from 'react'
import './App.css'

type Screen = 'welcome' | 'auth' | 'dashboard' | 'subscriptions' | 'archive' | 'settings'
type AuthMode = 'login' | 'signup'

type Company = {
  id: string
  name: string
  category: string
  subscribed: boolean
}

type AlertItem = {
  id: string
  company: string
  title: string
  time: string
  unread: boolean
  link: string
}

type ArchiveItem = {
  id: string
  company: string
  title: string
  date: string
  tag: string
}

const initialCompanies: Company[] = [
  { id: 'naver', name: '네이버', category: '플랫폼', subscribed: true },
  { id: 'kakao', name: '카카오', category: '플랫폼', subscribed: true },
  { id: 'hyundai', name: '현대자동차', category: '제조', subscribed: false },
  { id: 'samsung', name: '삼성전자', category: '반도체', subscribed: false },
]

const initialAlerts: AlertItem[] = [
  {
    id: 'a1',
    company: '네이버',
    title: 'AI 검색 서비스 베타 오픈',
    time: '5분 전',
    unread: true,
    link: 'https://www.naver.com',
  },
  {
    id: 'a2',
    company: '카카오',
    title: '클라우드 사업 확대 발표',
    time: '32분 전',
    unread: true,
    link: 'https://www.kakaocorp.com',
  },
  {
    id: 'a3',
    company: '현대자동차',
    title: '전기차 전용 플랫폼 론칭',
    time: '1시간 전',
    unread: false,
    link: 'https://www.hyundai.com',
  },
]

const initialArchive: ArchiveItem[] = [
  {
    id: 'i1',
    company: '삼성전자',
    title: '반도체 투자 확대 및 생산시설 확장',
    date: '2026-08-03',
    tag: '투자',
  },
  {
    id: 'i2',
    company: '네이버',
    title: '클라우드 서비스 출시 계획 공유',
    date: '2026-08-02',
    tag: '서비스',
  },
]

function App() {
  const [screen, setScreen] = useState<Screen>('welcome')
  const [authMode, setAuthMode] = useState<AuthMode>('login')
  const [companies, setCompanies] = useState<Company[]>(initialCompanies)
  const [search, setSearch] = useState('')
  const [webPush, setWebPush] = useState(true)
  const [messenger, setMessenger] = useState(false)
  const [quietHours, setQuietHours] = useState(true)

  const visibleCompanies = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    if (!keyword) return companies
    return companies.filter((company) => {
      return (
        company.name.toLowerCase().includes(keyword) ||
        company.category.toLowerCase().includes(keyword)
      )
    })
  }, [companies, search])

  const subscribedCompanies = companies.filter((company) => company.subscribed)
  const unreadCount = initialAlerts.filter((alert) => alert.unread).length

  const handleToggleSubscription = (companyId: string) => {
    setCompanies((prev) =>
      prev.map((company) =>
        company.id === companyId
          ? { ...company, subscribed: !company.subscribed }
          : company,
      ),
    )
  }

  const handleAuthSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setScreen('dashboard')
  }

  const handleLogout = () => {
    setScreen('welcome')
    setAuthMode('login')
  }

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return (
          <div className="stack">
            <div className="hero-card">
              <div>
                <p className="eyebrow">최신 기업 보도자료 실시간 알림</p>
                <h2>기자와 언론인이 놓치는 정보 없이 빠르게 대응합니다.</h2>
                <p>
                  구독한 기업의 공식 보도자료를 실시간으로 확인하고, 보도자료
                  아카이브와 알림 설정까지 한 번에 관리하세요.
                </p>
              </div>
              <button type="button" className="primary" onClick={() => setScreen('auth')}>
                시작하기
              </button>
            </div>

            <div className="grid two-col">
              <section className="panel">
                <div className="panel-head">
                  <h3>핵심 기능</h3>
                  <span>제품 흐름 반영</span>
                </div>
                <ul className="list">
                  <li className="list-item">
                    <div>
                      <strong>기업 구독 관리</strong>
                      <p>관심 있는 기업을 검색해 구독 상태를 바로 조절합니다.</p>
                    </div>
                  </li>
                  <li className="list-item">
                    <div>
                      <strong>실시간 알림</strong>
                      <p>신규 보도자료를 즉시 확인할 수 있는 대시보드를 제공합니다.</p>
                    </div>
                  </li>
                  <li className="list-item">
                    <div>
                      <strong>아카이브 검색</strong>
                      <p>수집된 보도자료를 기업명, 날짜, 키워드로 다시 찾아봅니다.</p>
                    </div>
                  </li>
                </ul>
              </section>

              <section className="panel">
                <div className="panel-head">
                  <h3>사용자 흐름</h3>
                  <span>로그인 → 대시보드 → 구독/아카이브</span>
                </div>
                <div className="chip-row">
                  <span className="chip">인증/온보딩</span>
                  <span className="chip">홈/대시보드</span>
                  <span className="chip">기업 구독</span>
                  <span className="chip">아카이브</span>
                </div>
              </section>
            </div>
          </div>
        )
      case 'dashboard':
        return (
          <div className="stack">
            <div className="hero-card">
              <div>
                <p className="eyebrow">오늘의 최신 보도자료</p>
                <h2>관심 기업의 새 소식을 한눈에 확인하세요</h2>
                <p>
                  구독 중인 기업의 새 보도자료가 등록되면 즉시 알림을 받을 수
                  있습니다.
                </p>
              </div>
              <button type="button" onClick={() => setScreen('subscriptions')}>
                기업 구독 관리
              </button>
            </div>

            <div className="grid two-col">
              <section className="panel">
                <div className="panel-head">
                  <h3>실시간 알림</h3>
                  <span>{unreadCount}건 새 알림</span>
                </div>
                <ul className="list">
                  {initialAlerts.map((alert) => (
                    <li key={alert.id} className="list-item">
                      <div>
                        <strong>{alert.company}</strong>
                        <p>{alert.title}</p>
                      </div>
                      <div className="meta">
                        <span>{alert.time}</span>
                        {alert.unread ? <em>NEW</em> : null}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="panel">
                <div className="panel-head">
                  <h3>구독 중인 기업</h3>
                  <span>{subscribedCompanies.length}개</span>
                </div>
                <div className="chip-row">
                  {subscribedCompanies.map((company) => (
                    <span key={company.id} className="chip">
                      {company.name}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )
      case 'subscriptions':
        return (
          <div className="stack">
            <div className="section-title">
              <div>
                <p className="eyebrow">기업 구독 관리</p>
                <h2>지원 기업을 검색해 구독 상태를 관리하세요</h2>
              </div>
              <button type="button" onClick={() => setScreen('dashboard')}>
                대시보드로
              </button>
            </div>

            <div className="search-box">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="기업명 또는 산업군을 입력하세요"
              />
            </div>

            <div className="panel">
              <div className="panel-head">
                <h3>검색 결과</h3>
                <span>{visibleCompanies.length}개</span>
              </div>
              <ul className="list">
                {visibleCompanies.map((company) => (
                  <li key={company.id} className="list-item company-row">
                    <div>
                      <strong>{company.name}</strong>
                      <p>{company.category}</p>
                    </div>
                    <button
                      type="button"
                      className={company.subscribed ? 'secondary' : 'primary'}
                      onClick={() => handleToggleSubscription(company.id)}
                    >
                      {company.subscribed ? '구독 해지' : '구독 추가'}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )
      case 'archive':
        return (
          <div className="stack">
            <div className="section-title">
              <div>
                <p className="eyebrow">보도자료 아카이브</p>
                <h2>수집된 보도자료를 검색하고 다시 확인하세요</h2>
              </div>
            </div>

            <div className="filter-row">
              <span className="filter-pill">키워드 검색</span>
              <span className="filter-pill">기업명 필터</span>
              <span className="filter-pill">날짜 범위</span>
            </div>

            <div className="panel">
              <ul className="list">
                {initialArchive.map((item) => (
                  <li key={item.id} className="list-item archive-item">
                    <div>
                      <strong>{item.title}</strong>
                      <p>{item.company} · {item.date}</p>
                    </div>
                    <span className="tag">{item.tag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )
      case 'settings':
        return (
          <div className="stack">
            <div className="section-title">
              <div>
                <p className="eyebrow">알림/계정 설정</p>
                <h2>알림 채널과 수신 조건을 맞춤 설정하세요</h2>
              </div>
            </div>

            <div className="panel">
              <div className="setting-row">
                <div>
                  <strong>웹 푸시 알림</strong>
                  <p>브라우저에서 실시간 알림을 수신합니다.</p>
                </div>
                <button
                  type="button"
                  className={webPush ? 'toggle on' : 'toggle'}
                  onClick={() => setWebPush((prev) => !prev)}
                >
                  {webPush ? 'ON' : 'OFF'}
                </button>
              </div>
              <div className="setting-row">
                <div>
                  <strong>메신저 봇 연동</strong>
                  <p>카카오톡이나 텔레그램으로도 알림을 받을 수 있습니다.</p>
                </div>
                <button
                  type="button"
                  className={messenger ? 'toggle on' : 'toggle'}
                  onClick={() => setMessenger((prev) => !prev)}
                >
                  {messenger ? 'ON' : 'OFF'}
                </button>
              </div>
              <div className="setting-row">
                <div>
                  <strong>수신 제한 시간대</strong>
                  <p>밤 시간대에는 알림을 자동으로 줄입니다.</p>
                </div>
                <button
                  type="button"
                  className={quietHours ? 'toggle on' : 'toggle'}
                  onClick={() => setQuietHours((prev) => !prev)}
                >
                  {quietHours ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            <button type="button" className="logout" onClick={handleLogout}>
              로그아웃
            </button>
          </div>
        )
      case 'auth':
      default:
        return (
          <div className="auth-card">
            <div className="auth-tabs">
              <button
                type="button"
                className={authMode === 'login' ? 'tab active' : 'tab'}
                onClick={() => setAuthMode('login')}
              >
                로그인
              </button>
              <button
                type="button"
                className={authMode === 'signup' ? 'tab active' : 'tab'}
                onClick={() => setAuthMode('signup')}
              >
                회원가입
              </button>
            </div>

            <form className="auth-form" onSubmit={handleAuthSubmit}>
              <label>
                이메일
                <input type="email" placeholder="name@example.com" />
              </label>
              <label>
                비밀번호
                <input type="password" placeholder="••••••••" />
              </label>
              {authMode === 'signup' ? (
                <label>
                  비밀번호 확인
                  <input type="password" placeholder="••••••••" />
                </label>
              ) : null}
              <button type="submit" className="primary wide">
                {authMode === 'login' ? '로그인' : '계정 생성'}
              </button>
            </form>
          </div>
        )
    }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <p className="eyebrow">실시간 보도자료 알림 서비스</p>
          <h1>PR Pulse</h1>
          <p className="muted">관심 기업의 최신 소식을 놓치지 않는 뉴스룸 운영 도구</p>
        </div>

        <nav className="nav-list">
          <button type="button" className={screen === 'welcome' ? 'nav-item active' : 'nav-item'} onClick={() => setScreen('welcome')}>
            서비스 소개
          </button>
          <button type="button" className={screen === 'auth' ? 'nav-item active' : 'nav-item'} onClick={() => setScreen('auth')}>
            로그인/회원가입
          </button>
          <button type="button" className={screen === 'dashboard' ? 'nav-item active' : 'nav-item'} onClick={() => setScreen('dashboard')}>
            홈/대시보드
          </button>
          <button type="button" className={screen === 'subscriptions' ? 'nav-item active' : 'nav-item'} onClick={() => setScreen('subscriptions')}>
            기업 구독 관리
          </button>
          <button type="button" className={screen === 'archive' ? 'nav-item active' : 'nav-item'} onClick={() => setScreen('archive')}>
            보도자료 아카이브
          </button>
          <button type="button" className={screen === 'settings' ? 'nav-item active' : 'nav-item'} onClick={() => setScreen('settings')}>
            알림/계정 설정
          </button>
        </nav>

        <div className="sidebar-card">
          <p>오늘의 핵심 지표</p>
          <strong>{unreadCount}건의 새 알림</strong>
          <span>{subscribedCompanies.length}개 기업 구독 중</span>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">최신 기업 보도자료 실시간 알림</p>
            <h2>언론인/기자에게 꼭 필요한 정보 수집 흐름</h2>
          </div>
          <button type="button" className="primary" onClick={() => setScreen('auth')}>
            시작하기
          </button>
        </header>

        <section className="content-card">{renderScreen()}</section>
      </main>
    </div>
  )
}

export default App
