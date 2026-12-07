import './ListStatistics.css'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import client from '../api'
import type { Contact, ShortnameListing, StatisticListing } from '@ssbno-statreg/shared'
import { PaginatedStatisticsTable } from '../components/StatisticsTable'
import {
  EXPERIMENTAL_Suggestion as Suggestion,
  type SuggestionItem,
  Button,
  Field,
  Heading,
  Label,
  Spinner,
} from '@statisticsnorway/design-react'
import { Link as ReactRouterLink, useLocation, useNavigate, useSearchParams } from 'react-router'
import { PlusCircleIcon } from '@navikt/aksel-icons'
import { useAuth } from '../context/AuthContext'
import { RowCountSelect } from '../components/RowCountSelect'
import { ErrorAlert } from '../components/ErrorAlert'

const DEFAULT_SORT = 'name'

export default function ListStatistics() {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const shortnameQuery = searchParams.get('shortname')
  const contactQuery = searchParams.get('contact')
  const statisticNameQuery = searchParams.get('name')
  const sortQuery = searchParams.get('sort') || DEFAULT_SORT
  const [count, setCount] = useState(20)
  const [start, setStart] = useState(0)
  const [total, setTotal] = useState(0)
  const [statistics, setStatistics] = useState<StatisticListing[]>([])
  const [shortnames, setShortnames] = useState<ShortnameListing[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [apiError, setApiError] = useState<string[]>([])
  const [optionsStatus, setOptionsStatus] = useState<'idle' | 'loading' | 'loaded'>('idle')
  const { auth } = useAuth()
  const createStatisticButtonRef = useRef<HTMLAnchorElement>(null)

  // Defer building the (potentially large) option lists until the user opens it.
  const deferredShortnames = useDeferredValue(shortnames, [])
  const deferredContacts = useDeferredValue(contacts, [])

  const deferredStatisticsName = useMemo(
    () => [...new Set(deferredShortnames.map(({ statistic_name }) => statistic_name).filter((name) => !!name))],
    [deferredShortnames]
  )

  const shortnameOptions = useMemo(
    () =>
      deferredShortnames.map((shortname) => {
        const value = `shortname:${shortname.shortname}`
        return (
          <Suggestion.Option className='suggestion-item' key={value} label={shortname.shortname} value={value}>
            {shortname.shortname}
            <div className='category-label'>Kortnavn</div>
          </Suggestion.Option>
        )
      }),
    [deferredShortnames]
  )

  const contactOptions = useMemo(
    () =>
      deferredContacts.map((contact) => {
        const value = `contact:${contact.principalName}`
        const label = `${contact.name} ${contact.principalName}`.trim()

        return (
          <Suggestion.Option className='suggestion-item' key={value} label={label} value={value}>
            {contact.name} ({contact.principalName})<div className='category-label'>Kontakt</div>
          </Suggestion.Option>
        )
      }),
    [deferredContacts]
  )

  const statisticsNameOptions = useMemo(
    () =>
      deferredStatisticsName.map((name) => {
        const value = `name:${name}`
        return (
          <Suggestion.Option className='suggestion-item' key={value} label={name} value={value}>
            {name}
            <div className='category-label'>Statistikknavn</div>
          </Suggestion.Option>
        )
      }),
    [deferredStatisticsName]
  )

  let selectedFilter: SuggestionItem | null = null

  if (shortnameQuery) {
    selectedFilter = { label: shortnameQuery, value: `shortname:${shortnameQuery}` }
  } else if (contactQuery) {
    selectedFilter = { label: contactQuery, value: `contact:${contactQuery}` }
  } else if (statisticNameQuery) {
    selectedFilter = { label: statisticNameQuery, value: `name:${statisticNameQuery}` }
  }

  useEffect(() => {
    void fetchStatistics(start, count, shortnameQuery, contactQuery, statisticNameQuery, sortQuery)
  }, [start, count, shortnameQuery, contactQuery, statisticNameQuery, sortQuery])

  useEffect(() => {
    if (!location.state?.returnFocusToCreateStatisticButton) return

    createStatisticButtonRef.current?.focus()
    navigate(location.pathname + location.search, { replace: true, state: null })
  }, [location.pathname, location.search, location.state, navigate])

  const fetchStatistics = async (
    start: number,
    count: number,
    shortnameQuery: string | null,
    contactQuery: string | null,
    statisticNameQuery: string | null,
    sortQuery: string
  ) => {
    const filter = {
      ...(shortnameQuery && {
        shortname: shortnameQuery,
      }),
      ...(contactQuery && {
        contact: contactQuery,
      }),
      ...(statisticNameQuery && {
        name: statisticNameQuery,
      }),
    }

    const { data, error } = await client.GET('/statistics', {
      params: { query: { start, count, sort: sortQuery, ...filter } },
    })

    if (error) {
      setApiError((prev) => [...prev, error.message])
      return
    }

    setStatistics(data.statistics ?? [])
    setTotal(data.total ?? 0)
  }

  useEffect(() => {
    if (optionsStatus !== 'loading') return

    async function fetchFilterOptions() {
      const { data: shortnamesData, error: shortnamesError } = await client.GET('/shortnames')
      if (shortnamesError) {
        setApiError((prev) => [...prev, shortnamesError.message])
      } else {
        setShortnames(shortnamesData ?? [])
      }

      const { data: contactsData, error: contactsError } = await client.GET('/contacts')
      if (contactsError) {
        setApiError((prev) => [...prev, contactsError.message])
      } else {
        setContacts(contactsData ?? [])
      }

      setOptionsStatus('loaded')
    }

    void fetchFilterOptions()
  }, [optionsStatus])

  function updateRowCount(newCount: number) {
    setCount(newCount)
    setStart(0)
  }

  function updateCurrentPage(currentPage: number) {
    setStart((currentPage - 1) * count)
  }

  function onFilterChange(selected: SuggestionItem | null) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      next.delete('shortname')
      next.delete('contact')
      next.delete('name')

      if (selected) {
        const [category, value] = selected.value.split(':')
        if (category === 'shortname' || category === 'contact' || category === 'name') {
          next.set(category, value)
        }
      }

      return next
    })
  }

  function onSortChange(newSortBy: string) {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev)
      // Clearing the sort falls back to the default, which is kept out of the URL
      if (newSortBy && newSortBy !== DEFAULT_SORT) {
        next.set('sort', newSortBy)
      } else {
        next.delete('sort')
      }
      return next
    })
  }

  return (
    <div className='list-statistics-container'>
      {apiError.length > 0 && <ErrorAlert message={apiError} />}
      <div className='header-container'>
        <Heading level={1} data-size='sm'>
          Statistikkoversikt
        </Heading>
        {auth?.isAdmin && (
          <Button datas-size='md' aria-haspopup='dialog' asChild>
            <ReactRouterLink ref={createStatisticButtonRef} to='/statistikk/opprett' reloadDocument>
              Opprett ny statistikk <PlusCircleIcon />
            </ReactRouterLink>
          </Button>
        )}
      </div>
      <div className='suggestion-container'>
        <Field>
          <Label>Filtrer på kortnavn, statistikknavn eller kontakt</Label>
          <Suggestion onSelectedChange={(selected) => onFilterChange(selected)} selected={selectedFilter}>
            <Suggestion.Input onFocus={() => setOptionsStatus((status) => (status === 'idle' ? 'loading' : status))} />
            <Suggestion.Clear onClick={() => onFilterChange(null)} />
            <Suggestion.List className='suggestion-list'>
              {optionsStatus !== 'loaded' ? (
                <li className='suggestion-item' aria-live='polite'>
                  <Spinner aria-label='Laster' data-size='sm' /> Laster...
                </li>
              ) : (
                <>
                  <Suggestion.Empty>Ingen treff</Suggestion.Empty>
                  {shortnameOptions} {contactOptions} {statisticsNameOptions}
                </>
              )}
            </Suggestion.List>
          </Suggestion>
        </Field>
        <RowCountSelect selectedRowCount={count} updateRowCount={updateRowCount} />
      </div>
      <div>
        <PaginatedStatisticsTable
          start={start}
          count={count}
          total={total}
          sortBy={sortQuery}
          onSortChange={onSortChange}
          statistics={statistics}
          setCurrentPage={updateCurrentPage}
        />
      </div>
    </div>
  )
}
