const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Send email function
const sendEmail = async ({ to, subject, html }) => {
    try {
        const mailOptions = {
            from: process.env.EMAIL_FROM || 'Medicare Hospital <noreply@medicare.com>',
            to,
            subject,
            html
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('📧 Email sent:', info.messageId);
        return info;
    } catch (error) {
        console.error('❌ Email error:', error.message);
        throw error;
    }
};

// Email templates
const emailTemplates = {
    appointmentConfirmation: (data) => ({
        subject: 'Appointment Confirmation - Medicare Hospital',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
                    .details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
                    .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e5e7eb; }
                    .detail-label { color: #6b7280; }
                    .detail-value { font-weight: 600; color: #111827; }
                    .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
                    .btn { display: inline-block; background: #0ea5e9; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin-top: 15px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>🏥 Appointment Confirmed</h1>
                    </div>
                    <div class="content">
                        <p>Dear ${data.patientName},</p>
                        <p>Your appointment has been confirmed. Here are your appointment details:</p>
                        
                        <div class="details">
                            <div class="detail-row">
                                <span class="detail-label">Appointment ID:</span>
                                <span class="detail-value">#${data.appointmentId}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Doctor:</span>
                                <span class="detail-value">${data.doctorName}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Department:</span>
                                <span class="detail-value">${data.department}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Date:</span>
                                <span class="detail-value">${data.date}</span>
                            </div>
                            <div class="detail-row">
                                <span class="detail-label">Time:</span>
                                <span class="detail-value">${data.time}</span>
                            </div>
                        </div>

                        <p><strong>Important:</strong> Please arrive 15 minutes before your scheduled appointment time.</p>
                        
                        <p>If you need to reschedule or cancel, please contact us at least 24 hours in advance.</p>

                        <div class="footer">
                            <p>Medicare Hospital</p>
                            <p>123 Healthcare Avenue, Medical City</p>
                            <p>Emergency: +1 (234) 567-8911</p>
                        </div>
                    </div>
                </div>
            </body>
            </html>
        `
    }),

    appointmentReminder: (data) => ({
        subject: 'Appointment Reminder - Medicare Hospital',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #f59e0b 0%, #ef4444 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
                    .reminder-box { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 0 8px 8px 0; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>⏰ Appointment Reminder</h1>
                    </div>
                    <div class="content">
                        <p>Dear ${data.patientName},</p>
                        
                        <div class="reminder-box">
                            <p><strong>Reminder:</strong> You have an appointment tomorrow!</p>
                            <p>Doctor: ${data.doctorName}</p>
                            <p>Date: ${data.date} at ${data.time}</p>
                        </div>

                        <p>Please remember to:</p>
                        <ul>
                            <li>Bring your ID and insurance card</li>
                            <li>Arrive 15 minutes early</li>
                            <li>Bring any relevant medical records</li>
                        </ul>

                        <p>Best regards,<br>Medicare Hospital Team</p>
                    </div>
                </div>
            </body>
            </html>
        `
    }),

    contactResponse: (data) => ({
        subject: 'Thank You for Contacting Medicare Hospital',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>✉️ Message Received</h1>
                    </div>
                    <div class="content">
                        <p>Dear ${data.name},</p>
                        <p>Thank you for contacting Medicare Hospital. We have received your message and will respond within 24-48 hours.</p>
                        <p>If you have an urgent medical concern, please call our emergency line at <strong>+1 (234) 567-8911</strong>.</p>
                        <p>Best regards,<br>Medicare Hospital Team</p>
                    </div>
                </div>
            </body>
            </html>
        `
    })
};

module.exports = { sendEmail, emailTemplates };
