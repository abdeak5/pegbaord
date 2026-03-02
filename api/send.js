import { Resend } from 'resend';

// The RESEND_API_KEY should be set in Vercel Environment Variables
const resend = new Resend(process.env.RESEND_API_KEY || 're_jir3qQND_M1Jpd4EB5hdsDR1xEN3Q2jo2');

// The notification email should be set in Vercel. We use a default placeholder or we can use the user's provided email.
// IMPORTANT: Resend free tier only allows sending TO the email address associated with the account, OR from a verified domain.
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL || 'orginyz123@gmail.com';

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const { firstName, lastName, phone, wilaya, address, deliveryType, totalPrice } = req.body;

        const emailHtml = `
      <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right; background-color: #f8fafc; padding: 20px;">
        <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 10px; padding: 30px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
          <h2 style="color: #2563eb; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 20px;">طلب جديد - Peg Board DZ</h2>
          
          <table style="width:100%; border-collapse: collapse; text-align: right;" dir="rtl">
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; color: #64748b; width: 40%;"><b>الإسم واللقب:</b></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold; color: #0f172a;">${firstName} ${lastName}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; color: #64748b;"><b>رقم الهاتف:</b></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-family: monospace; font-size: 1.1em; color: #0f172a; direction: ltr; text-align: right;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; color: #64748b;"><b>الولاية:</b></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold; color: #0f172a;">${wilaya}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; color: #64748b;"><b>العنوان التفصيلي:</b></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; color: #0f172a;">${address}</td>
            </tr>
            <tr>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; color: #64748b;"><b>نوع التوصيل:</b></td>
              <td style="padding: 12px; border-bottom: 1px solid #e2e8f0; font-weight: bold; color: #2563eb;">${deliveryType}</td>
            </tr>
            <tr>
              <td style="padding: 15px 12px; color: #0f172a; font-size: 1.1em;"><b>المجموع الإجمالي:</b></td>
              <td style="padding: 15px 12px; color: #f43f5e; font-weight: bold; font-size: 1.3em;">${totalPrice}</td>
            </tr>
          </table>

          <div style="margin-top: 30px; text-align: center; color: #64748b; font-size: 0.9em;">
            هذه الرسالة تم إرسالها تلقائياً من موقع Peg Board DZ
          </div>
        </div>
      </div>
    `;

        const data = await resend.emails.send({
            from: 'PegBoard Orders <onboarding@resend.dev>', // Resend requirement for free tier / testing
            to: [NOTIFICATION_EMAIL], // The user's receiver email. Defaulting to their Vercel configured email via env var
            subject: `طلب جديد: ${firstName} ${lastName} - ${wilaya}`,
            html: emailHtml,
        });

        if (data.error) {
            console.error("Resend API Return Error: ", data.error);
            return res.status(400).json({ error: data.error });
        }

        return res.status(200).json({ success: true, data });
    } catch (error) {
        console.error("Resend API Catch Error: ", error);
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}
