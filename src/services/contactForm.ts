import { contactFormConfig } from '@/config/contactForm'

/*
 * Validación y envío del formulario de contacto. Sin dependencias: fetch nativo.
 * El componente solo muestra estados; aquí se decide si un envío ha sido aceptado.
 */

export interface ContactMessage {
  email: string
  subject: string
  message: string
}

export type ContactField = keyof ContactMessage
export type ContactErrors = Partial<Record<ContactField, string>>

// Comprobación sencilla y tolerante: algo@algo.dominio, sin espacios.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Devuelve un mensaje comprensible por cada campo incorrecto (vacío si todo es válido). */
export function validateContactMessage(values: ContactMessage): ContactErrors {
  const { limits } = contactFormConfig
  const errors: ContactErrors = {}
  const email = values.email.trim()
  const subject = values.subject.trim()
  const message = values.message.trim()

  if (!email) errors.email = 'Escribe tu correo electrónico.'
  else if (email.length > limits.email || !EMAIL_PATTERN.test(email))
    errors.email = 'Revisa el correo: debe tener un formato como nombre@dominio.com.'

  if (!subject) errors.subject = 'Escribe un asunto.'
  else if (subject.length > limits.subject)
    errors.subject = `El asunto puede tener hasta ${limits.subject} caracteres.`

  if (!message) errors.message = 'Escribe tu mensaje.'
  else if (message.length > limits.message)
    errors.message = `El mensaje puede tener hasta ${limits.message} caracteres.`

  return errors
}

export type SendResult =
  | { ok: true }
  | { ok: false; reason: 'rate-limit' | 'rejected' | 'network' | 'unexpected' }

/**
 * Envía el mensaje. Solo devuelve `ok: true` si la respuesta es HTTP 2xx y el servicio
 * confirma `success: true`; cualquier otra cosa (error HTTP, JSON inesperado, red caída
 * o tiempo agotado) es un fallo.
 *
 * `honeypot` es el valor de la casilla oculta `botcheck`: una persona nunca la marca.
 */
export async function sendContactMessage(
  values: ContactMessage,
  honeypot = false,
): Promise<SendResult> {
  const { endpoint, accessKey, fromName, subjectPrefix, timeoutMs } = contactFormConfig
  const email = values.email.trim()
  const subject = values.subject.trim()

  // `subject` y `replyto` son campos reservados de Web3Forms: fijan el asunto del correo y
  // la dirección de respuesta. El asunto del visitante viaja también en su propio campo
  // (`asunto`) para que no se pierda si el prefijo cambia.
  const payload = {
    access_key: accessKey,
    subject: `${subjectPrefix}: ${subject}`,
    from_name: fromName,
    replyto: email,
    email,
    asunto: subject,
    message: values.message.trim(),
    botcheck: honeypot,
  }

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs)

  let response: Response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } catch {
    return { ok: false, reason: 'network' }
  } finally {
    window.clearTimeout(timeout)
  }

  // Demasiados envíos seguidos: Web3Forms bloquea la IP un tiempo, haya o no cuerpo JSON.
  if (response.status === 429) return { ok: false, reason: 'rate-limit' }

  let body: unknown
  try {
    body = await response.json()
  } catch {
    return { ok: false, reason: 'unexpected' }
  }

  const successFlag =
    typeof body === 'object' && body !== null ? (body as { success?: unknown }).success : undefined

  if (response.ok && successFlag === true) return { ok: true }
  if (!response.ok || successFlag === false) return { ok: false, reason: 'rejected' }
  return { ok: false, reason: 'unexpected' }
}
