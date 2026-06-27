import Swal from 'sweetalert2'

const baseOptions = {
  confirmButtonColor: '#0f766e',
  buttonsStyling: true,
  width: 360,
  customClass: {
    popup: 'app-swal-popup',
    title: 'app-swal-title',
    htmlContainer: 'app-swal-text',
    confirmButton: 'app-swal-button'
  }
}

export const alertService = {
  success(message, title = 'Operacion completada') {
    return Swal.fire({
      ...baseOptions,
      icon: 'success',
      title,
      text: message
    })
  },
  error(message, title = 'Ocurrio un error') {
    return Swal.fire({
      ...baseOptions,
      icon: 'error',
      title,
      text: message
    })
  },
  warning(message, title = 'Revisa el formulario') {
    return Swal.fire({
      ...baseOptions,
      icon: 'warning',
      title,
      text: message
    })
  }
}
