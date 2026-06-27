export function parseApiError(error) {
  if (!error.response) {
    return {
      message: 'No se pudo conectar con la API. Verifica que el backend este activo.',
      errors: {},
      silent: false,
      network: true
    }
  }

  const payload = error.response.data || {}

  return {
    message: payload.message || `Error HTTP ${error.response.status}`,
    errors: payload.errors || {},
    silent: false,
    network: false
  }
}
