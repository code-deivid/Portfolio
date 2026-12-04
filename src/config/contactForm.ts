/**
 * Configuración del formulario de contacto (Web3Forms).
 *
 * La access key es pública por diseño: Web3Forms la usa desde el navegador y solo permite
 * enviar mensajes a la bandeja asociada. No hace falta ocultarla en un backend.
 * Documentación: https://docs.web3forms.com/
 */
export const contactFormConfig = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '81629c34-00d2-4866-9770-b8e4105ddc6b',
  /** Remitente que aparece en el correo recibido. */
  fromName: 'Portfolio code-deivid.com',
  /** Prefijo del asunto del correo; detrás va el asunto que escribe el visitante. */
  subjectPrefix: 'Portfolio',
  /** Tiempo máximo de espera antes de dar el envío por fallido. */
  timeoutMs: 15000,
  /**
   * Límites de longitud. Web3Forms no documenta un máximo por campo; estos valores
   * cubren cualquier mensaje razonable y evitan cuerpos desmesurados.
   */
  limits: {
    email: 254, // máximo práctico de una dirección de correo
    subject: 120,
    message: 5000,
  },
} as const
