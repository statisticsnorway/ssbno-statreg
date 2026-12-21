import { useEffect, useState } from 'react'
import './ListBlockedDates.css'
import { useAuth } from '../context/AuthContext'
import ErrorPage, { ErrorType } from './ErrorPage'
import { Button, Heading, Link, Paragraph, Popover, Table } from '@statisticsnorway/design-react'
import { ArrowLeftIcon, PlusCircleIcon, TrashIcon } from '@navikt/aksel-icons'
import { Link as ReactRouterLink } from 'react-router'
import { type BlockedReleaseDate } from '@ssbno-statreg/shared'
import client from '../api'
import { ErrorAlert } from '../components/ErrorAlert'
import { BlockedDateModal } from '../components/BlockedDateModal'

type BlockedDateRowProps = {
  readonly day: BlockedReleaseDate
  readonly onDelete: (date: string | undefined) => void
}

type BlockedDatesTableProps = {
  readonly days: readonly BlockedReleaseDate[]
  readonly onDelete: (date: string | undefined) => void
}

function BlockedDateRow({ day, onDelete }: BlockedDateRowProps) {
  const [open, setOpen] = useState(false)
  return (
    <Table.Row>
      <Table.Cell>{day.date}</Table.Cell>
      <Table.Cell>{day.blocked_comment}</Table.Cell>
      <Table.Cell className='delete-button-container'>
        {!day.automatically_blocked ? (
          <>
            <Button
              variant='tertiary'
              data-color='danger'
              aria-label='Slett sperredato'
              popoverTarget={`delete-popover${day.date}${day.blocked_comment?.replace(' ', '')}}`}
              onClick={() => setOpen(true)}
            >
              <TrashIcon />
            </Button>
            <Popover
              data-color='danger'
              id={`delete-popover${day.date}${day.blocked_comment?.replace(' ', '')}}`}
              open={open}
              onClose={() => setOpen(false)}
            >
              <Paragraph>Er du sikker på at du vil slette sperredatoen?</Paragraph>
              <div className='blocked-date-popover-buttons'>
                <Button
                  data-size='sm'
                  aria-label={`Slett sperret dato: ${day.date}`}
                  onClick={() => onDelete(day.date)}
                >
                  Slett
                </Button>
                <Button data-variant='tertiary' onClick={() => setOpen(false)} data-size='sm'>
                  Avbryt
                </Button>
              </div>
            </Popover>
          </>
        ) : (
          <span>-</span>
        )}
      </Table.Cell>
    </Table.Row>
  )
}

function BlockedDatesTable({ days, onDelete }: BlockedDatesTableProps) {
  return (
    <Table className='blocked-days-table'>
      <Table.Head>
        <Table.Row>
          <Table.HeaderCell key='dato'>Dato</Table.HeaderCell>
          <Table.HeaderCell key='kommentar'>Kommentar</Table.HeaderCell>
          <Table.HeaderCell key='slett' className='delete-column'>
            Slett
          </Table.HeaderCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {days.map((day) => (
          <BlockedDateRow key={`${day.date}${day.blocked_comment}`} day={day} onDelete={onDelete} />
        ))}
      </Table.Body>
    </Table>
  )
}

export default function ListBlockedDates() {
  const { auth, loading } = useAuth()
  if (loading) return null
  if (!auth?.isAdmin) return <ErrorPage type={ErrorType.NOTAUTH} />
  return <AdminBlockedDates />
}

function AdminBlockedDates() {
  const [blockedDates, setBlockedDates] = useState<BlockedReleaseDate[]>([])
  const [apiError, setApiError] = useState<string[]>([])
  const [showCreateModal, setShowCreateModal] = useState(false)

  async function fetchBlockedDates() {
    const { data, error } = await client.GET('/calendar/blocked-release-days')

    if (error) {
      setApiError((prev) => [...prev, error.message])
      return
    }

    setBlockedDates(data ?? [])
  }

  useEffect(() => {
    fetchBlockedDates()
  }, [])

  async function deleteBlockedDate(date: string | undefined) {
    if (!date) return

    const { data, error } = await client.DELETE('/calendar/blocked-release-days/{date}', {
      params: { path: { date } },
    })

    if (error) {
      setApiError((prev) => [...prev, error.message])
      return
    }

    setBlockedDates(data ?? [])
  }

  return (
    <>
      {apiError.length > 0 && <ErrorAlert message={apiError} />}
      <Link asChild>
        <ReactRouterLink to='/'>
          <ArrowLeftIcon /> Tilbake til publiseringsoversikten
        </ReactRouterLink>
      </Link>
      <div className='list-blocked-dates-container'>
        <div className='blocked-dates-header-container'>
          <Heading data-size='sm'>Sperrede datoer</Heading>
          <Paragraph>Datoer som er automatisk lagt inn kan ikke redigeres eller slettes</Paragraph>
          <Button
            className='blocked-dates-header-button'
            variant='tertiary'
            data-color='neutral'
            aria-label='Legg til ny sperret dato'
            onClick={() => setShowCreateModal(true)}
          >
            <PlusCircleIcon aria-hidden /> Legg til ny sperret dato
          </Button>
          {showCreateModal && (
            <BlockedDateModal
              setOpenCreateReleaseModal={setShowCreateModal}
              openCreateReleaseModal={showCreateModal}
              onCreated={fetchBlockedDates}
            />
          )}
        </div>
        <BlockedDatesTable days={blockedDates} onDelete={deleteBlockedDate} />
      </div>
    </>
  )
}
