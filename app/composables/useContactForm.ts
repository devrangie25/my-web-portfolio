import type { ContactFormData, ContactFormStatus } from '~/types/portfolio'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function useContactForm() {
  const form = reactive<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const errors = reactive<Partial<Record<keyof ContactFormData, string>>>({})
  const status = ref<ContactFormStatus>('idle')

  function validate(): boolean {
    errors.name = form.name.trim().length < 2 ? 'Please enter your name.' : ''
    errors.email = !EMAIL_PATTERN.test(form.email) ? 'Please enter a valid email.' : ''
    errors.subject = form.subject.trim().length < 3 ? 'Subject is required.' : ''
    errors.message = form.message.trim().length < 10 ? 'Message must be at least 10 characters.' : ''

    return !Object.values(errors).some(Boolean)
  }

  /**
   * Frontend-only handler. Replace with your API route when backend is ready:
   * await $fetch('/api/contact', { method: 'POST', body: form })
   */
  async function submit() {
    status.value = 'idle'
    if (!validate()) return

    status.value = 'loading'
    await new Promise((resolve) => setTimeout(resolve, 1200))

    // Demo: show success UI without claiming a real email was sent.
    status.value = 'success'
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
  }

  function resetStatus() {
    if (status.value === 'success' || status.value === 'error') {
      status.value = 'idle'
    }
  }

  return { form, errors, status, submit, resetStatus, validate }
}