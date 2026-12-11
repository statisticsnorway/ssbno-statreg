import { Alert, Heading, Link, Paragraph } from '@statisticsnorway/design-react'
import { useEffect, useRef } from 'react'

export function ErrorAlert(props: Readonly<{ message: string[] }>) {
  const alertRef = useRef<HTMLDivElement>(null)
  const message = props.message.join('. ')

  useEffect(() => {
    alertRef.current?.focus()
  }, [message])

  return (
    <Alert ref={alertRef} tabIndex={-1} className='ds-focus' data-color='danger' role='alert'>
      <Heading
        level={2}
        data-size='xs'
        style={{
          marginBottom: 'var(--ds-size-2)',
        }}
      >
        {'En feil har oppstått'}
      </Heading>
      <Paragraph>
        Noe gikk galt. Vennligst prøv på nytt, eller kontakt <Link href='mailto:desken@ssb.no'>desken</Link> dersom
        problemet vedvarer.
      </Paragraph>
      {props.message.length > 0 && (
        <Paragraph>
          <br />
          Teknisk feilmelding:
          <br />
          {message}
        </Paragraph>
      )}
    </Alert>
  )
}
