import { useState } from 'react'
import { vehicles } from '../../data/vehicles'
import { ActionButton } from '../buttons/Buttons'
import './enquiry-form.css'

type Mode = 'viewing' | 'information' | 'test-drive' | 'general'

const modeLabels: Record<Mode, string> = {
  viewing: 'Book a private viewing',
  information: 'Request vehicle information',
  'test-drive': 'Schedule a test drive',
  general: 'Send an enquiry',
}

export function EnquiryForm({
  mode = 'general',
  defaultVehicle,
}: {
  mode?: Mode
  defaultVehicle?: string
}) {
  const [submitted, setSubmitted] = useState(false)
  const [vehicle, setVehicle] = useState(defaultVehicle ?? '')

  if (submitted) {
    return (
      <div className="enquiry-done" role="status">
        <span className="enquiry-done__mark" aria-hidden="true">✦</span>
        <h3>Enquiry captured — demonstration</h3>
        <p>
          This website is a demonstration. Your details have <strong>not</strong> been sent to a real
          dealership. In a live deployment this form would connect to an enquiry service.
        </p>
        <ActionButton variant="outline-light" onClick={() => setSubmitted(false)}>Send another</ActionButton>
      </div>
    )
  }

  return (
    <form
      className="enquiry-form"
      onSubmit={(e) => {
        e.preventDefault()
        setSubmitted(true)
      }}
    >
      <p className="enquiry-form__eyebrow eyebrow">{modeLabels[mode]}</p>

      <div className="enquiry-form__grid">
        <Field label="Full name" id="name" required autoComplete="name" placeholder="Your name" />
        <Field label="Email" id="email" type="email" required autoComplete="email" placeholder="you@example.com" />
        <Field label="Phone" id="phone" type="tel" autoComplete="tel" placeholder="Optional" />

        <div className="field">
          <label htmlFor="vehicle">Preferred vehicle</label>
          <select id="vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
            <option value="">No specific vehicle</option>
            {vehicles.map((v) => (
              <option key={v.id} value={`${v.manufacturer} ${v.model}`}>
                {v.manufacturer} {v.model}
              </option>
            ))}
          </select>
        </div>

        {mode === 'viewing' || mode === 'test-drive' ? (
          <Field label="Preferred date" id="date" type="date" />
        ) : null}

        <div className="field field--full">
          <label htmlFor="message">Message</label>
          <textarea id="message" rows={3} placeholder="Tell us what you are looking for (optional)" />
        </div>
      </div>

      <div className="enquiry-form__foot">
        <p>Demonstration form — no enquiry is transmitted.</p>
        <ActionButton type="submit" variant="champagne">Submit enquiry <span aria-hidden="true">↗</span></ActionButton>
      </div>
    </form>
  )
}

function Field({
  label, id, type = 'text', required, autoComplete, placeholder,
}: {
  label: string
  id: string
  type?: string
  required?: boolean
  autoComplete?: string
  placeholder?: string
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required ? ' *' : ''}</label>
      <input id={id} type={type} required={required} autoComplete={autoComplete} placeholder={placeholder} />
    </div>
  )
}
