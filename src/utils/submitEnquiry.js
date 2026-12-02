const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const REQUEST_TIMEOUT_MS = 12000

/**
 * Submits student enquiry form payloads to Web3Forms.
 * Requires VITE_WEB3FORMS_ACCESS_KEY to be defined in the build environment.
 */
export async function submitEnquiry(formValues) {
  if (formValues.botcheck) {
    return {
      ok: false,
      code: 'SPAM_BLOCKED',
      message: 'Submission rejected by spam protection.',
    }
  }

  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim()

  if (!accessKey) {
    return {
      ok: false,
      code: 'MISSING_CONFIG',
      message:
        'Enquiry delivery is not connected yet: set VITE_WEB3FORMS_ACCESS_KEY in your .env file to activate live Web3Forms email delivery.',
    }
  }

  const payload = {
    access_key: accessKey,
    subject: `New Program Enquiry: ${formValues.course} — ${formValues.fullName}`,
    from_name: 'PrathamBridge Website Enquiry',
    name: formValues.fullName.trim(),
    email: formValues.email.trim(),
    phone: formValues.phone.trim(),
    college: formValues.college.trim(),
    course: formValues.course.trim(),
    message: formValues.message.trim(),
    botcheck: '',
  }

  const controller = new AbortController()
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })

    const data = await response.json().catch(() => ({}))

    if (!response.ok || !data.success) {
      return {
        ok: false,
        code: 'SUBMIT_ERROR',
        message:
          data.message ||
          'We could not deliver your enquiry right now. Please try again or reach out via our contact page.',
      }
    }

    return {
      ok: true,
      message:
        'Your enquiry has been received. An academic advisor will review your selected program and get back to you soon.',
    }
  } catch (error) {
    if (error?.name === 'AbortError') {
      return {
        ok: false,
        code: 'TIMEOUT_ERROR',
        message: 'Request timed out while sending your enquiry. Please check your connection and try again.',
      }
    }
    throw error
  } finally {
    clearTimeout(timeoutId)
  }
}
