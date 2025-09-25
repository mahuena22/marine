import { MailService, MailDataRequired } from '@sendgrid/mail'

const sendGridApiKey = process.env.SENDGRID_API_KEY
if (!sendGridApiKey) {
    throw new Error('SENDGRID_API_KEY environment variable must be set')
}
const mailService = new MailService()
mailService.setApiKey(sendGridApiKey)

interface EmailParams {
    to: string
    from: string
    subject: string
    text?: string
    html?: string
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
    try {
        const contents: MailDataRequired['content'] = [
            { type: 'text/plain', value: params.text || '' },
        ]

        if (params.text) {
            contents.push({ type: 'text/plain', value: params.text })
        } else {
            contents.push({ type: 'text/plain', value: params.text || '' })
        }

        if (params.html) {
            contents.push({ type: 'text/html', value: params.html })
        }

        if (contents.length === 0) {
            throw new Error('Email content is required')
        }

        const emailData: MailDataRequired = {
            ...params,
            content: [...contents],
        } as MailDataRequired

        await mailService.send(emailData)
        return true
    } catch (error) {
        console.error('SendGrid email error:', error)
        return false
    }
}
