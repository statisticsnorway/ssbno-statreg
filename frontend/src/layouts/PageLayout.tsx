import './PageLayout.css'
import ssbLogo from '../assets/SSB_logo_black.svg'

import { matchPath, Outlet } from 'react-router'
import { Link, Avatar, Switch, Spinner } from '@statisticsnorway/design-react'
import { useAuth } from '../context/AuthContext'
import { useState } from 'react'
import { saveAdminMode } from '../api'
import SelectedPage from './SelectedPage'

const Header = () => {
  const { auth } = useAuth()
  const [switchFailed, setSwitchFailed] = useState(false)

  function changeAdminMode(enabled: boolean) {
    if (!auth?.canSwitchAdminMode) return
    try {
      saveAdminMode(enabled)
    } catch {
      setSwitchFailed(true)
      return
    }
    const adminPages = [
      '/oppgaver',
      '/sperredato',
      '/statistikk/opprett',
      '/statistikk/:shortname/opprett',
      '/statistikk/:shortname/rediger',
    ]
    if (!enabled && adminPages.some((path) => matchPath(path, window.location.pathname))) {
      window.location.replace('/')
    } else {
      window.location.reload()
    }
  }

  const firstNameLetter = auth?.fullName?.charAt(0)

  function renderAvatar() {
    return <Avatar aria-label={auth?.fullName ?? ''} initials={firstNameLetter} />
  }

  return (
    <div id='header'>
      <div className='header-content' data-color='brand1' data-size='sm'>
        <a href='/' aria-label='Statistikkregisteret forside'>
          <img src={ssbLogo} className='logo' alt='SSB logo' />
        </a>
        <div className='header-links'>
          <SelectedPage>
            {[
              <Link key='releases' href='/'>
                Publiseringsoversikt
              </Link>,
              <Link key='statistics' href='/statistikk'>
                Statistikkoversikt
              </Link>,
              ...(auth?.isAdmin
                ? [
                    <Link key='tasks' href='/oppgaver'>
                      Desken
                    </Link>,
                  ]
                : []),
            ]}
          </SelectedPage>
          <div className='header-user-info'>
            {auth?.canSwitchAdminMode && (
              <Switch
                label='Adminmodus'
                checked={auth.isAdmin === true}
                onChange={(event) => changeAdminMode(event.target.checked)}
              />
            )}
            {switchFailed && (
              <span role='alert'>Kunne ikke endre adminmodus. Tillat nettleserlagring og prøv igjen.</span>
            )}
            {auth?.email?.split('@')[0] ?? ''}
            {renderAvatar()}
          </div>
        </div>
      </div>
    </div>
  )
}

const PageLayout = () => {
  const { loading } = useAuth()
  if (loading) return <Spinner aria-label='Henter brukertilgang' />
  return (
    <>
      <Header />
      <main id='page-content' data-color='brand1' data-size='sm'>
        <div className='content'>
          <Outlet />
        </div>
      </main>
    </>
  )
}

export default PageLayout
