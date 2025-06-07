import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  console.warn("SENDGRID_API_KEY not configured - email notifications will be disabled");
}

const mailService = new MailService();
const apiKey = process.env.SENDGRID_API_KEY;
if (apiKey) {
  mailService.setApiKey(apiKey);
}

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  if (!process.env.SENDGRID_API_KEY) {
    console.log('Email notification skipped - SENDGRID_API_KEY not configured');
    return false;
  }
  
  try {
    const emailData = {
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    };
    
    await mailService.send(emailData);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export async function sendPartnerNotification(partnerData: {
  name: string;
  email: string;
  message?: string | null;
}): Promise<boolean> {
  const htmlContent = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #333;">New Partner Interest - Ziqsy</h2>
      <div style="background: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <h3 style="margin-top: 0; color: #555;">Contact Details</h3>
        <p><strong>Name/Organization:</strong> ${partnerData.name}</p>
        <p><strong>Email:</strong> ${partnerData.email}</p>
        ${partnerData.message ? `<p><strong>Message:</strong></p><p style="background: white; padding: 15px; border-radius: 4px; border-left: 4px solid #d3a38c;">${partnerData.message}</p>` : ''}
      </div>
      <p style="color: #666; font-size: 14px;">
        This notification was sent automatically when someone submitted the partner interest form on your website.
      </p>
    </div>
  `;

  const textContent = `
New Partner Interest - Ziqsy

Contact Details:
Name/Organization: ${partnerData.name}
Email: ${partnerData.email}
${partnerData.message ? `Message: ${partnerData.message}` : ''}

This notification was sent automatically when someone submitted the partner interest form on your website.
  `;

  return await sendEmail({
    to: 'admin@ziqsy.com',
    from: 'noreply@ziqsy.com',
    subject: `New Partner Interest: ${partnerData.name}`,
    text: textContent,
    html: htmlContent,
  });
}