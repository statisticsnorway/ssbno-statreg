import './PageLayout.css'
import ssbLogo from '../assets/SSB_logo_black.svg'

import { Outlet } from 'react-router'
import { Link, Avatar } from '@statisticsnorway/design-react'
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
            {auth?.email?.split('@')[0] ?? ''}
            {renderAvatar()}
          </div>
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
