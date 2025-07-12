import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, date, time, guests, message } = body

    // Validar que tots els camps obligatoris estiguin presents
    if (!name || !email || !phone || !date || !time || !guests) {
      return NextResponse.json(
        { error: 'Tots els camps obligatoris són necessaris' },
        { status: 400 }
      )
    }

    // Configurar el transportador de nodemailer amb Zoho SMTP
    const transporter = nodemailer.createTransport({
      host: 'smtp.zoho.eu', // o smtp.zoho.com per a comptes globals
      port: 587,
      secure: false, // true per al port 465, false per als altres ports
      auth: {
        user: process.env.ZOHO_EMAIL,
        pass: process.env.ZOHO_PASSWORD,
      },
    })

    // Configurar el contingut del correu
    const mailOptions = {
      from: `Nova Reserva <${process.env.ZOHO_EMAIL}>`,
      to: process.env.RESTAURANT_EMAIL || process.env.ZOHO_EMAIL,
      subject: `Nova reserva - ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #c41e3a; text-align: center; margin-bottom: 30px;">🥢🍣 Nova Reserva al Restaurant</h2>
            
            <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #333; margin-top: 0;">Dades del Client</h3>
              <p><strong>Nom:</strong> ${name}</p>
              <p><strong>Correu electrònic:</strong> ${email}</p>
              <p><strong>Telèfon:</strong> ${phone}</p>
            </div>
            
            <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #333; margin-top: 0;">Detalls de la Reserva</h3>
              <p><strong>Data:</strong> ${new Date(date).toLocaleDateString('ca-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
              <p><strong>Hora:</strong> ${time}</p>
              <p><strong>Nombre de persones:</strong> ${guests === 'more' ? 'Més de 8 persones' : guests + (guests === '1' ? ' persona' : ' persones')}</p>
            </div>
            
            ${message ? `
            <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #333; margin-top: 0;">Comentaris Especials</h3>
              <p style="font-style: italic;">${message}</p>
            </div>
            ` : ''}
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #666; font-size: 14px;">Aquest correu s'ha generat automàticament des del formulari de reserva de la web.</p>
            </div>
          </div>
        </div>
      `,
      text: `
        Nova reserva al restaurant

        Dades del client:
        - Nom: ${name}
        - Correu electrònic: ${email}
        - Telèfon: ${phone}

        Detalls de la reserva:
        - Data: ${new Date(date).toLocaleDateString('ca-ES')}
        - Hora: ${time}
        - Nombre de persones: ${guests === 'more' ? 'Més de 8 persones' : guests + (guests === '1' ? ' persona' : ' persones')}
        
        ${message ? `Comentaris especials: ${message}` : ''}
      `
    }

    // Enviar el correu de confirmació al client
    const clientMailOptions = {
      from: `Confirmació Reserva <${process.env.ZOHO_EMAIL}>`,
      to: email,
      subject: 'Confirmació de reserva - 220 Sushi',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #c41e3a; text-align: center; margin-bottom: 30px;">🥢🍣 Reserva Confirmada</h2>
            
            <p style="font-size: 16px; margin-bottom: 20px;">Hola <strong>${name}</strong>,</p>
            
            <p style="margin-bottom: 20px;">Gràcies per la teva reserva! Hem rebut la teva sol·licitud i la processarem aviat.</p>
            
            <div style="background-color: #f8f8f8; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
              <h3 style="color: #333; margin-top: 0;">Detalls de la teva reserva:</h3>
              <p><strong>Data:</strong> ${new Date(date).toLocaleDateString('ca-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</p>
              <p><strong>Hora:</strong> ${time}</p>
              <p><strong>Persones:</strong> ${guests === 'more' ? 'Més de 8 persones' : guests}</p>
            </div>
            
            <p style="margin-bottom: 20px;">Ens posarem en contacte amb tu aviat per confirmar la disponibilitat.</p>
            
            <a href="mailto:${process.env.CONTACT_EMAIL || process.env.ZOHO_EMAIL}" style="text-decoration: none;">
              <div style="background-color: #c41e3a; color: white; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0; cursor: pointer; transition: background-color 0.3s;">
                <p style="margin: 0; font-weight: bold;">Si tens alguna pregunta, no dubtis en contactar-nos!</p>
              </div>
            </a>
            
            <div style="text-align: center; margin-top: 30px;">
              <p style="color: #666; font-size: 14px;">Gràcies per triar 220 Sushi</p>
            </div>
          </div>
        </div>
      `,
      text: `
        Reserva Confirmada - 220 Sushi

        Hola ${name},

        Gràcies per la teva reserva! Hem rebut la teva sol·licitud i la processarem aviat.

        Detalls de la teva reserva:
        - Data: ${new Date(date).toLocaleDateString('ca-ES')}
        - Hora: ${time}
        - Persones: ${guests === 'more' ? 'Més de 8 persones' : guests}

        Ens posarem en contacte amb tu aviat per confirmar la disponibilitat.

        Gràcies per triar 220 Sushi!
      `
    }

    // Enviar els correus
    await transporter.sendMail(mailOptions) // Correu al restaurant
    await transporter.sendMail(clientMailOptions) // Correu de confirmació al client

    return NextResponse.json(
      { message: 'Reserva enviada correctament' },
      { status: 200 }
    )

  } catch (error) {
    console.error('Error enviant el correu:', error)
    return NextResponse.json(
      { error: 'Error enviant la reserva. Si us plau, torna-ho a intentar.' },
      { status: 500 }
    )
  }
}
