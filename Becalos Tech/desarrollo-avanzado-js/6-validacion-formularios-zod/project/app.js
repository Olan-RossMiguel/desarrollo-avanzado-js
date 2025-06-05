import z from 'https://cdn.jsdelivr.net/npm/zod@3.25.11/+esm'

const registerSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Correo electrónico inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  confirmPassword: z.string().min(6, "Debes confirmar tu contraseña"),
}).refine(data => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
})

const form = document.getElementById('registerForm')

form.addEventListener('submit', (event) => {
  event.preventDefault()

  const data = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    password: document.getElementById('password').value,
    confirmPassword: document.getElementById('confirmPassword').value
  }

  const result = registerSchema.safeParse(data)

  // Limpiar errores anteriores
  document.querySelectorAll('.error-message').forEach(e => e.remove())
  document.querySelectorAll('input').forEach(input => {
    input.classList.remove('error-border')
  })

  if (!result.success) {
    result.error.errors.forEach(err => {
      const input = document.getElementById(err.path[0])
      input.classList.add('error-border')

      const error = document.createElement('p')
      error.textContent = err.message
      error.classList.add('error-message')
      input.insertAdjacentElement('afterend', error)
    })
    return
  }

  alert('Formulario válido. Registrado con éxito.')
})

