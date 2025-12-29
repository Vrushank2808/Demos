const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

// Send email function
const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"${process.env.SMTP_FROM_NAME}" <${process.env.SMTP_FROM_EMAIL}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email sending failed:', error.message);
    return { success: false, error: error.message };
  }
};

// Email templates
const emailTemplates = {
  // Order confirmation email
  orderConfirmation: (order) => ({
    subject: `Order Confirmed - #${order.order_number}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Poppins', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #FF6B35, #E63946); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .order-details { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
          .item-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
          .total-row { font-weight: bold; font-size: 18px; color: #FF6B35; }
          .footer { text-align: center; padding: 20px; color: #666; }
          .status-badge { display: inline-block; padding: 8px 16px; background: #10B981; color: white; border-radius: 20px; font-weight: 600; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🍽️ Savoria Restaurant</h1>
            <p>Your Order Has Been Confirmed!</p>
          </div>
          <div class="content">
            <h2>Hi ${order.customer_name},</h2>
            <p>Thank you for your order! We're preparing your delicious meal with care.</p>
            
            <div class="order-details">
              <h3>Order #${order.order_number}</h3>
              <p><strong>Order Type:</strong> ${order.order_type}</p>
              <p><strong>Status:</strong> <span class="status-badge">${order.status}</span></p>
              
              <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
              
              <h4>Order Items:</h4>
              ${order.items ? order.items.map(item => `
                <div class="item-row">
                  <span>${item.quantity}x ${item.item_name}</span>
                  <span>$${item.total.toFixed(2)}</span>
                </div>
              `).join('') : ''}
              
              <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
              
              <div class="item-row">
                <span>Subtotal</span>
                <span>$${order.subtotal.toFixed(2)}</span>
              </div>
              <div class="item-row">
                <span>Tax</span>
                <span>$${order.tax.toFixed(2)}</span>
              </div>
              ${order.delivery_fee > 0 ? `
              <div class="item-row">
                <span>Delivery Fee</span>
                <span>$${order.delivery_fee.toFixed(2)}</span>
              </div>
              ` : ''}
              <div class="item-row total-row">
                <span>Total</span>
                <span>$${order.total.toFixed(2)}</span>
              </div>
            </div>
            
            ${order.order_type === 'delivery' ? `
            <div class="order-details">
              <h4>Delivery Address:</h4>
              <p>${order.customer_address}</p>
            </div>
            ` : ''}
            
            <p>If you have any questions, feel free to contact us at <a href="tel:+1234567890">+1 234 567 890</a></p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Savoria Restaurant. All rights reserved.</p>
            <p>123 Waterfront Drive, Marina Bay</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Order Confirmation - #${order.order_number}\n\nHi ${order.customer_name},\n\nYour order has been confirmed. Total: $${order.total.toFixed(2)}\n\nThank you for choosing Savoria Restaurant!`
  }),

  // Reservation confirmation email
  reservationConfirmation: (reservation) => ({
    subject: `Reservation Confirmed - ${reservation.date}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Poppins', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2A9D8F, #264653); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .header h1 { margin: 0; font-size: 28px; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .reservation-card { background: white; padding: 25px; border-radius: 8px; margin: 20px 0; text-align: center; }
          .date-time { font-size: 24px; color: #2A9D8F; font-weight: bold; margin: 10px 0; }
          .detail-item { padding: 10px; border-bottom: 1px solid #eee; }
          .footer { text-align: center; padding: 20px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🍽️ Savoria Restaurant</h1>
            <p>Your Table is Reserved!</p>
          </div>
          <div class="content">
            <h2>Hi ${reservation.customer_name},</h2>
            <p>Great news! Your reservation has been confirmed. We look forward to welcoming you!</p>
            
            <div class="reservation-card">
              <h3>Reservation Details</h3>
              <div class="date-time">
                📅 ${new Date(reservation.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <div class="date-time">
                🕐 ${reservation.time}
              </div>
              
              <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;">
              
              <div class="detail-item">
                <strong>Party Size:</strong> ${reservation.guests} ${reservation.guests > 1 ? 'guests' : 'guest'}
              </div>
              ${reservation.occasion ? `
              <div class="detail-item">
                <strong>Occasion:</strong> ${reservation.occasion}
              </div>
              ` : ''}
              ${reservation.table_number ? `
              <div class="detail-item">
                <strong>Table:</strong> ${reservation.table_number}
              </div>
              ` : ''}
            </div>
            
            ${reservation.special_requests ? `
            <div class="reservation-card">
              <h4>Special Requests:</h4>
              <p>${reservation.special_requests}</p>
            </div>
            ` : ''}
            
            <p><strong>Important:</strong> Please arrive 10-15 minutes before your reservation time. We hold tables for 15 minutes past the reservation time.</p>
            
            <p>Need to modify or cancel? Contact us at <a href="tel:+1234567890">+1 234 567 890</a></p>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Savoria Restaurant. All rights reserved.</p>
            <p>123 Waterfront Drive, Marina Bay</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Reservation Confirmed!\n\nHi ${reservation.customer_name},\n\nYour table is reserved for ${reservation.date} at ${reservation.time} for ${reservation.guests} guests.\n\nSee you soon!\nSavoria Restaurant`
  }),

  // Contact form acknowledgment
  contactAcknowledgment: (contact) => ({
    subject: `We've Received Your Message - Savoria Restaurant`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Poppins', Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #FF6B35, #E63946); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .message-box { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #FF6B35; }
          .footer { text-align: center; padding: 20px; color: #666; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🍽️ Savoria Restaurant</h1>
            <p>Thank You for Reaching Out!</p>
          </div>
          <div class="content">
            <h2>Hi ${contact.name},</h2>
            <p>Thank you for contacting Savoria Restaurant. We've received your message and will get back to you within 24-48 hours.</p>
            
            <div class="message-box">
              <h4>Your Message:</h4>
              <p><strong>Subject:</strong> ${contact.subject || 'General Inquiry'}</p>
              <p>${contact.message}</p>
            </div>
            
            <p>In the meantime, feel free to:</p>
            <ul>
              <li>Call us directly at <a href="tel:+1234567890">+1 234 567 890</a></li>
              <li>Make a reservation online</li>
              <li>Browse our menu</li>
            </ul>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Savoria Restaurant. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Thank you for contacting Savoria Restaurant!\n\nHi ${contact.name},\n\nWe've received your message and will respond within 24-48 hours.\n\nBest regards,\nSavoria Restaurant Team`
  }),

  // Admin notification for new order
  adminNewOrder: (order) => ({
    subject: `🔔 New Order Received - #${order.order_number}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; }
          .alert { background: #FEF3C7; border-left: 4px solid #F59E0B; padding: 15px; margin: 10px 0; }
          .details { background: #f5f5f5; padding: 20px; border-radius: 8px; }
        </style>
      </head>
      <body>
        <div class="alert">
          <strong>⚡ New Order Alert!</strong>
        </div>
        <div class="details">
          <h2>Order #${order.order_number}</h2>
          <p><strong>Customer:</strong> ${order.customer_name}</p>
          <p><strong>Phone:</strong> ${order.customer_phone}</p>
          <p><strong>Type:</strong> ${order.order_type}</p>
          <p><strong>Total:</strong> $${order.total.toFixed(2)}</p>
          <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
        </div>
        <p>Please check the admin dashboard for full details.</p>
      </body>
      </html>
    `,
    text: `New Order #${order.order_number} from ${order.customer_name}. Total: $${order.total.toFixed(2)}`
  })
};

module.exports = {
  sendEmail,
  emailTemplates
};
