import { useState, useEffect } from 'react'
import { useNavigate, useParams, Link as ReactRouterLink } from 'react-router'
import { Heading, Link, Paragraph, Details, Card, Button, Spinner, Popover } from '@statisticsnorway/design-react'
import { PencilWritingIcon, TrashIcon } from '@navikt/aksel-icons'
import { ApprovalStatusTag } from '../components/ApprovalStatus'
import client from '../api'
import { useAuth } from '../context/AuthContext'
import { type ReleaseDetails, type Version } from '@ssbno-statreg/shared'
import { formatDateTime, formatDate, formatVariant } from '../lib/utils'
import { ErrorAlert } from '../components/ErrorAlert'
import { ChangeLogTable } from '../components/VersionTable'
import ErrorPage, { ErrorType } from './ErrorPage'

function formatStatisticName(statistic: ReleaseDetails['statistic']): string {
  if (!statistic || !statistic.name || !statistic.shortname) return '-'
  return `${statistic.name} (${statistic.shortname})`
}

function formatPeriod(from?: string, to?: string): string {
  return `${formatDate(from)} – ${formatDate(to)}`
}

export default function ShowRelease() {
  const { auth } = useAuth()
  const [release, setRelease] = useState<ReleaseDetails>({})
  const [versions, setVersions] = useState<Version[] | null>(null)
  const [isLoadingVersions, setIsLoadingVersions] = useState(false)
  const [apiError, setApiError] = useState<string[]>([])
  const [isNotFound, setIsNotFound] = useState(false)
  const [isDeletePopoverOpen, setIsDeletePopoverOpen] = useState(false)
  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {
    async function fetchRelease() {
      setApiError([])
      setIsNotFound(false)
      const { data, error, response } = await client.GET('/releases/{id}', {
        params: { path: { id: id as string } },
      })

      if (error) {
        if (response.status === 410 || response.status === 404) {
          setIsNotFound(true)
        } else {
          setApiError([error.message])
        }
        return
      }

      setRelease(data)
    }
    fetchRelease()
  }, [id])

  const approvalStatus = release.approval_status
  const statisticName = formatStatisticName(release.statistic)
  const period = formatPeriod(release.period_from, release.period_to)
  const publishTime = formatDateTime(release.publish_time)
  const variant = formatVariant(release.variant)

  async function fetchVersions() {
    if (!id || versions !== null || isLoadingVersions) return

    setIsLoadingVersions(true)

    const { data, error } = await client.GET('/releases/{id}/versions', {
      params: { path: { id: Number(id) } },
    })

    if (error) {
      setApiError((prev) => [...prev, error.message])
      setIsLoadingVersions(false)
      setVersions([])
      return
    }

    setVersions(data ?? [])
    setIsLoadingVersions(false)
  }

  async function archiveRelease() {
    if (!id || !auth?.isAdmin) return

    const { error } = await client.PUT('/releases/{id}', {
      params: { path: { id } },
      body: {
        archived: true,
        publish_time: release.publish_time,
        period_from: release.period_from,
        period_to: release.period_to,
        release_date_precision: release.release_date_precision,
        comment: 'Archived by admin',
      },
    })

    if (error) {
      setApiError((prev) => [...prev, error.message])
      return
    }

    navigate(-1)
  }

  if (isNotFound) {
    return <ErrorPage type={ErrorType.NOTFOUND} />
  }

  return (
    <>
      {apiError.length > 0 && <ErrorAlert message={apiError} />}
      <div>
        <Heading data-size='md' level={1}>
          Publiseringsdato
        </Heading>
        <Heading data-size='xs'>{publishTime}</Heading>
        {approvalStatus && <ApprovalStatusTag status={approvalStatus} />}
      </div>
      <div>
        <Heading data-size='xs'>Statistikk</Heading>
        <Link href={`/statistikk/${release.statistic?.shortname}`}>{statisticName}</Link>
      </div>
      <div>
        <Heading data-size='xs'>Variant</Heading>
        <Paragraph>{variant}</Paragraph>
      </div>
      <div>
        <Heading data-size='xs'>Måleperiode</Heading>
        <Paragraph>{period}</Paragraph>
      </div>
      <div style={{ width: '100%' }}>
        <Card>
          <Details>
            <Details.Summary onClick={fetchVersions}>Versjonshistorikk</Details.Summary>
            <Details.Content>
              {isLoadingVersions ? (
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Spinner aria-label='Henter versjonshistorikk' />
                </div>
              ) : (
                <ChangeLogTable versions={versions ?? []} />
              )}
            </Details.Content>
          </Details>
        </Card>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <Button asChild data-size='sm' variant='tertiary'>
          <ReactRouterLink to={`/publisering/${id}/rediger`}>
            <PencilWritingIcon aria-hidden /> Rediger
          </ReactRouterLink>
        </Button>
        {auth?.isAdmin && (
          <Popover.TriggerContext>
            <Popover.Trigger
              data-size='sm'
              variant='tertiary'
              data-color='danger'
              onClick={() => setIsDeletePopoverOpen(!isDeletePopoverOpen)}
            >
              <TrashIcon aria-hidden /> Slett
            </Popover.Trigger>
            <Popover
              placement='left'
              open={isDeletePopoverOpen}
              onClose={() => setIsDeletePopoverOpen(false)}
              data-color='danger'
            >
              <Paragraph>Datoen vil bli fjernet fra kalenderen. Vil du fortsatt slette datoen?</Paragraph>
              <div style={{ display: 'flex', gap: 'var(--ds-size-2)', marginTop: 'var(--ds-size-2)' }}>
                <Button
                  data-color='danger'
                  onClick={() => {
                    setIsDeletePopoverOpen(false)
                    archiveRelease()
                  }}
                >
                  Ja, slett
                </Button>
                <Button variant='tertiary' onClick={() => setIsDeletePopoverOpen(false)}>
                  Avbryt
                </Button>
              </div>
            </Popover>
          </Popover.TriggerContext>
        )}
      </div>
    </>
  )
}
