import { Resend } from 'resend'
import { NextResponse } from 'next/server'

// Your email address - you'll receive quote requests here
const YOUR_EMAIL = process.env.QUOTE_RECIPIENT_EMAIL || 'your-email@example.com'

interface QuoteFormData {
  tripType: string
  fullName: string
  phone: string
  email: string
  from?: string
  to?: string
  departure?: string
  returnDate?: string
  guests: string
  luggage: string
  flexibleDates: boolean
  petTravel: boolean
  specialRequest: string
  legs?: Array<{ from: string; to: string; departure: string }>
}

function formatDateTime(dateTimeStr: string): string {
  if (!dateTimeStr) return 'Not specified'
  const date = new Date(dateTimeStr)
  return date.toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })
}

function generateEmailHtml(data: QuoteFormData): string {
  const tripTypeLabel = {
    'one-way': 'One Way',
    'round-trip': 'Round Trip',
    'multi-city': 'Multi City',
  }[data.tripType] || data.tripType

  let flightDetailsHtml = ''
  
  if (data.tripType === 'multi-city' && data.legs) {
    flightDetailsHtml = data.legs.map((leg, index) => `
      <div style="background: #1a1a2e; border-radius: 8px; padding: 16px; margin-bottom: 12px;">
        <h4 style="color: #c9a962; margin: 0 0 12px 0; font-size: 14px;">Flight ${index + 1}</h4>
        <table style="width: 100%;">
          <tr>
            <td style="color: #888; padding: 4px 0;">From:</td>
            <td style="color: #fff; text-align: right;">${leg.from || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="color: #888; padding: 4px 0;">To:</td>
            <td style="color: #fff; text-align: right;">${leg.to || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="color: #888; padding: 4px 0;">Date & Time:</td>
            <td style="color: #fff; text-align: right;">${formatDateTime(leg.departure)}</td>
          </tr>
        </table>
      </div>
    `).join('')
  } else {
    flightDetailsHtml = `
      <table style="width: 100%;">
        <tr>
          <td style="color: #888; padding: 8px 0;">From:</td>
          <td style="color: #fff; text-align: right;">${data.from || 'Not specified'}</td>
        </tr>
        <tr>
          <td style="color: #888; padding: 8px 0;">To:</td>
          <td style="color: #fff; text-align: right;">${data.to || 'Not specified'}</td>
        </tr>
        <tr>
          <td style="color: #888; padding: 8px 0;">Departure:</td>
          <td style="color: #fff; text-align: right;">${formatDateTime(data.departure || '')}</td>
        </tr>
        ${data.tripType === 'round-trip' ? `
        <tr>
          <td style="color: #888; padding: 8px 0;">Return:</td>
          <td style="color: #fff; text-align: right;">${formatDateTime(data.returnDate || '')}</td>
        </tr>
        ` : ''}
      </table>
    `
  }

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; background-color: #0a0a14; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <div style="max-width: 600px; margin: 0 auto; padding: 40px 20px;">
        
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 40px;">
          <h1 style="color: #c9a962; font-size: 28px; font-weight: 300; letter-spacing: 4px; margin: 0 0 8px 0;">
            NEW CHARTER REQUEST
          </h1>
          <p style="color: #666; font-size: 12px; letter-spacing: 2px; margin: 0;">
            PRIVATE AVIATION INQUIRY
          </p>
        </div>

        <!-- Trip Type Badge -->
        <div style="text-align: center; margin-bottom: 32px;">
          <span style="display: inline-block; background: linear-gradient(135deg, #c9a962, #8b7355); color: #000; padding: 8px 24px; border-radius: 20px; font-size: 12px; font-weight: 600; letter-spacing: 2px;">
            ${tripTypeLabel.toUpperCase()}
          </span>
        </div>

        <!-- Client Info -->
        <div style="background: #12121f; border: 1px solid #1a1a2e; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h3 style="color: #c9a962; font-size: 12px; letter-spacing: 2px; margin: 0 0 16px 0; border-bottom: 1px solid #1a1a2e; padding-bottom: 12px;">
            CLIENT INFORMATION
          </h3>
          <table style="width: 100%;">
            <tr>
              <td style="color: #888; padding: 8px 0;">Name:</td>
              <td style="color: #fff; text-align: right; font-weight: 500;">${data.fullName}</td>
            </tr>
            <tr>
              <td style="color: #888; padding: 8px 0;">Phone:</td>
              <td style="color: #fff; text-align: right;">
                <a href="tel:${data.phone}" style="color: #c9a962; text-decoration: none;">${data.phone}</a>
              </td>
            </tr>
            <tr>
              <td style="color: #888; padding: 8px 0;">Email:</td>
              <td style="color: #fff; text-align: right;">
                <a href="mailto:${data.email}" style="color: #c9a962; text-decoration: none;">${data.email}</a>
              </td>
            </tr>
          </table>
        </div>

        <!-- Flight Details -->
        <div style="background: #12121f; border: 1px solid #1a1a2e; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h3 style="color: #c9a962; font-size: 12px; letter-spacing: 2px; margin: 0 0 16px 0; border-bottom: 1px solid #1a1a2e; padding-bottom: 12px;">
            FLIGHT DETAILS
          </h3>
          ${flightDetailsHtml}
        </div>

        <!-- Passengers & Luggage -->
        <div style="background: #12121f; border: 1px solid #1a1a2e; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h3 style="color: #c9a962; font-size: 12px; letter-spacing: 2px; margin: 0 0 16px 0; border-bottom: 1px solid #1a1a2e; padding-bottom: 12px;">
            PASSENGERS & LUGGAGE
          </h3>
          <table style="width: 100%;">
            <tr>
              <td style="color: #888; padding: 8px 0;">Passengers:</td>
              <td style="color: #fff; text-align: right;">${data.guests || '0'}</td>
            </tr>
            <tr>
              <td style="color: #888; padding: 8px 0;">Luggage / Bags:</td>
              <td style="color: #fff; text-align: right;">${data.luggage || '0'}</td>
            </tr>
          </table>
        </div>

        <!-- Preferences -->
        <div style="background: #12121f; border: 1px solid #1a1a2e; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h3 style="color: #c9a962; font-size: 12px; letter-spacing: 2px; margin: 0 0 16px 0; border-bottom: 1px solid #1a1a2e; padding-bottom: 12px;">
            PREFERENCES
          </h3>
          <table style="width: 100%;">
            <tr>
              <td style="color: #888; padding: 8px 0;">Flexible with dates:</td>
              <td style="color: #fff; text-align: right;">
                <span style="color: ${data.flexibleDates ? '#4ade80' : '#888'};">
                  ${data.flexibleDates ? '✓ Yes' : 'No'}
                </span>
              </td>
            </tr>
            <tr>
              <td style="color: #888; padding: 8px 0;">Travelling with pet:</td>
              <td style="color: #fff; text-align: right;">
                <span style="color: ${data.petTravel ? '#4ade80' : '#888'};">
                  ${data.petTravel ? '✓ Yes' : 'No'}
                </span>
              </td>
            </tr>
          </table>
        </div>

        ${data.specialRequest ? `
        <!-- Special Requests -->
        <div style="background: #12121f; border: 1px solid #1a1a2e; border-radius: 12px; padding: 24px; margin-bottom: 24px;">
          <h3 style="color: #c9a962; font-size: 12px; letter-spacing: 2px; margin: 0 0 16px 0; border-bottom: 1px solid #1a1a2e; padding-bottom: 12px;">
            SPECIAL REQUESTS
          </h3>
          <p style="color: #fff; margin: 0; line-height: 1.6;">${data.specialRequest}</p>
        </div>
        ` : ''}

        <!-- Footer -->
        <div style="text-align: center; padding-top: 24px; border-top: 1px solid #1a1a2e;">
          <p style="color: #666; font-size: 12px; margin: 0 0 8px 0;">
            This request was submitted via your website
          </p>
          <p style="color: #444; font-size: 11px; margin: 0;">
            ${new Date().toLocaleString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: 'numeric',
              minute: '2-digit',
              timeZoneName: 'short'
            })}
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}

export async function POST(request: Request) {
  try {
    const data: QuoteFormData = await request.json()

    // Validate required fields
    if (!data.fullName || !data.email || !data.phone) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Initialize Resend inside the handler so it only runs at runtime, not build time
    const resend = new Resend(process.env.RESEND_API_KEY)

    const { error } = await resend.emails.send({
      from: 'Charter Request <onboarding@resend.dev>', // Change this to your verified domain
      to: YOUR_EMAIL,
      replyTo: data.email,
      subject: `New Charter Request from ${data.fullName}`,
      html: generateEmailHtml(data),
    })

    if (error) {
      console.error('Resend error:', error)
      return NextResponse.json(
        { error: 'Failed to send email' },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

