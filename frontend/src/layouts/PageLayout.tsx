import './PageLayout.css'
import ssbLogo from '../assets/SSB_logo_black.svg'

import { Outlet, Link as ReactRouterLink } from 'react-router'
import { Link, Button, Avatar } from '@statisticsnorway/design-react'
import { useAuth } from '../context/AuthContext'
import SelectedPage from './SelectedPage'

const Header = () => {
  const { auth } = useAuth()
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
            <Link href='/'>Publiseringsoversikt</Link>
            <Link href='/statistikk'>Statistikkoversikt</Link>
          </SelectedPage>
          {auth?.isAdmin ? (
            <Button variant='tertiary' asChild>
              <ReactRouterLink to='/oppgaver' reloadDocument>
                Oppgaver {renderAvatar()}
              </ReactRouterLink>
            </Button>
          ) : (
            <div className='header-user-info'>
              {auth?.email?.split('@')[0] ?? ''}
              {renderAvatar()}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

const PageLayout = () => {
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
