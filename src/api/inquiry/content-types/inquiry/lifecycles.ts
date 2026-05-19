import nodemailer from 'nodemailer'

interface InquiryResult {
  id: number
  type: 'purchase' | 'donation' | 'commission' | 'general'
  submission: Record<string, unknown>
  submittedAt: string
}

function buildEmailBody(result: InquiryResult): string {
  const sub = result.submission ?? {}
  const lines = Object.entries(sub)
    .filter(([, v]) => v !== null && v !== '')
    .map(([k, v]) => {
      const label = k.replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())
      return `${label}: ${v}`
    })

  return [
    `New ${result.type === 'purchase' ? 'Acquisition' : 'Nonprofit'} Inquiry`,
    `Submitted: ${new Date(result.submittedAt).toUTCString()}`,
    '',
    ...lines,
  ].join('\n')
}

export default {
  async afterCreate({ result }: { result: InquiryResult }) {
    const ownerEmail = process.env.OWNER_EMAIL
    const smtpHost = process.env.SMTP_HOST
    const smtpPort = parseInt(process.env.SMTP_PORT ?? '587', 10)
    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS

    // Email is opt-in — skip silently if not configured
    if (!ownerEmail || !smtpHost || !smtpUser || !smtpPass) return

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: { user: smtpUser, pass: smtpPass },
      })

      const subject =
        result.type === 'purchase'
          ? `New Acquisition Inquiry — Eagle Commonwealth`
          : `New Nonprofit Request — Eagle Commonwealth`

      await transporter.sendMail({
        from: `"Eagle Commonwealth" <${smtpUser}>`,
        to: ownerEmail,
        subject,
        text: buildEmailBody(result),
      })
    } catch (err) {
      // Email failure must not break inquiry creation
      console.error('[inquiry] Email notification failed:', err)
    }
  },
}
