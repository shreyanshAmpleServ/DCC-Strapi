'use strict';

module.exports = () => ({


  async send(payload, templeteInformation = {}) {
    try {
      let text = '';
      let html = '';

      if (payload['is_html'] ?? false) {
        html = payload["html"];
      } else {
        text = payload["text"];
      }

      await strapi.plugins['email'].services.email.sendTemplatedEmail(
        {
          to: payload["email"]
        }, {
        subject: payload["subject"],
        text: text,
        html: html
      }, {
        result: templeteInformation
      }
      );
    } catch (error) {

      console.log('error from service', error);

    }
  },

  async consultationHTMLTemplate(data) {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Consultation Booking Details</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
  
  <!-- Main Container -->
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
  <tr>
  <td align="center" style="padding: 40px 20px;">
  
  <!-- Email Card -->
  <table role="presentation" style="max-width: 600px; width: 100%; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.1); overflow: hidden;">
  
  <!-- Header Section -->
  <tr>
  <td style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 35px 30px; text-align: center;">
  <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 600; letter-spacing: 1px;">
  📋 CONSULTATION BOOKING
  </h1>
  <p style="margin: 10px 0 0 0; color: #f0e6ff; font-size: 14px;">
  New Booking Request Received
  </p>
  </td>
  </tr>
  
  <!-- Greeting Section -->
  <tr>
  <td style="padding: 30px 30px 20px 30px;">
  <p style="margin: 0; color: #333333; font-size: 16px; line-height: 1.6;">
  <strong>Dear Admin,</strong>
  </p>
  <p style="margin: 10px 0 0 0; color: #666666; font-size: 14px; line-height: 1.6;">
  A new consultation booking request has been submitted. Please review the details below:
  </p>
  </td>
  </tr>
  
  <!-- Details Card -->
  <tr>
  <td style="padding: 0 30px;">
  <table role="presentation" style="width: 100%; background-color: #f8f9fc; border-radius: 10px; border: 1px solid #e8ecf4;">
  
  <!-- Name -->
  <tr>
  <td style="padding: 18px 20px; border-bottom: 1px solid #e8ecf4;">
  <table role="presentation" style="width: 100%;">
  <tr>
  <td style="width: 40px; vertical-align: top;">
  <span style="display: inline-block; width: 36px; height: 36px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; text-align: center; line-height: 36px; font-size: 16px;">
  👤
  </span>
  </td>
  <td style="vertical-align: top;">
  <p style="margin: 0; color: #999999; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
  Full Name
  </p>
  <p style="margin: 5px 0 0 0; color: #333333; font-size: 16px; font-weight: 600;">
  ${data?.name}
  </p>
  </td>
  </tr>
  </table>
  </td>
  </tr>
  
  <!-- Email -->
  <tr>
  <td style="padding: 18px 20px; border-bottom: 1px solid #e8ecf4;">
  <table role="presentation" style="width: 100%;">
  <tr>
  <td style="width: 40px; vertical-align: top;">
  <span style="display: inline-block; width: 36px; height: 36px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; text-align: center; line-height: 36px; font-size: 16px;">
  ✉️
  </span>
  </td>
  <td style="vertical-align: top;">
  <p style="margin: 0; color: #999999; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
  Email Address
  </p>
  <p style="margin: 5px 0 0 0; color: #333333; font-size: 16px; font-weight: 600;">
  ${data?.email}
  </p>
  </td>
  </tr>
  </table>
  </td>
  </tr>
  
  <!-- Phone -->
  <tr>
  <td style="padding: 18px 20px; border-bottom: 1px solid #e8ecf4;">
  <table role="presentation" style="width: 100%;">
  <tr>
  <td style="width: 40px; vertical-align: top;">
  <span style="display: inline-block; width: 36px; height: 36px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; text-align: center; line-height: 36px; font-size: 16px;">
  📞
  </span>
  </td>
  <td style="vertical-align: top;">
  <p style="margin: 0; color: #999999; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
  Phone Number
  </p>
  <p style="margin: 5px 0 0 0; color: #333333; font-size: 16px; font-weight: 600;">
  ${data?.phone}
  </p>
  </td>
  </tr>
  </table>
  </td>
  </tr>
  
  <!-- Company -->
  <tr>
  <td style="padding: 18px 20px; border-bottom: 1px solid #e8ecf4;">
  <table role="presentation" style="width: 100%;">
  <tr>
  <td style="width: 40px; vertical-align: top;">
  <span style="display: inline-block; width: 36px; height: 36px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; text-align: center; line-height: 36px; font-size: 16px;">
  🏢
  </span>
  </td>
  <td style="vertical-align: top;">
  <p style="margin: 0; color: #999999; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
  Company Name
  </p>
  <p style="margin: 5px 0 0 0; color: #333333; font-size: 16px; font-weight: 600;">
  ${data?.company_name}
  </p>
  </td>
  </tr>
  </table>
  </td>
  </tr>
  
  <!-- Position -->
  <tr>
  <td style="padding: 18px 20px; border-bottom: 1px solid #e8ecf4;">
  <table role="presentation" style="width: 100%;">
  <tr>
  <td style="width: 40px; vertical-align: top;">
  <span style="display: inline-block; width: 36px; height: 36px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; text-align: center; line-height: 36px; font-size: 16px;">
  💼
  </span>
  </td>
  <td style="vertical-align: top;">
  <p style="margin: 0; color: #999999; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
  Position / Title
  </p>
  <p style="margin: 5px 0 0 0; color: #333333; font-size: 16px; font-weight: 600;">
  ${data?.message}
  </p>
  </td>
  </tr>
  </table>
  </td>
  </tr>
  
  <!-- Questions / Notes -->
  <tr>
  <td style="padding: 18px 20px;">
  <table role="presentation" style="width: 100%;">
  <tr>
  <td style="width: 40px; vertical-align: top;">
  <span style="display: inline-block; width: 36px; height: 36px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 8px; text-align: center; line-height: 36px; font-size: 16px;">
  📝
  </span>
  </td>
  <td style="vertical-align: top;">
  <p style="margin: 0; color: #999999; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">
  Questions / Consultation Notes
  </p>
  <p style="margin: 5px 0 0 0; color: #333333; font-size: 15px; line-height: 1.6;">
  I would like to discuss about implementing a new digital marketing
  </p>
  </td>
  </tr>
  </table>
  </td>
  </tr>
  
  </table>
  </td>
  </tr>
  <tr>
  <td style="padding: 0 30px;">
  <hr style="border: none; border-top: 1px solid #e8ecf4; margin: 0;">
  </td>
  </tr>
  
  <!-- Footer -->
  <tr>
  <td style="padding: 25px 30px; text-align: center; background-color: #f8f9fc;">
  <p style="margin: 0; color: #999999; font-size: 13px;">
  This booking request was submitted via your website.
  </p>
  <p style="margin: 10px 0 0 0; color: #666666; font-size: 12px;">
  © ${(new Date()).getFullYear()} ${data?.brand_name}. All rights reserved.
  </p>
  </td>
  </tr>
  
  </table>

  </td>
  </tr>
  </table>
  
</body>
</html>
`;
  },
  async reqQuoteHTMLTemplate(data) {
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Quote Request</title>
</head>
<body style="margin:0;padding:0;background-color:#f0f4f8;font-family:'Georgia',serif;">

  <!-- Outer wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0f4f8;padding:40px 0;">
    <tr>
      <td align="center">

        <!-- Email Card -->
        <table width="620" cellpadding="0" cellspacing="0" border="0" style="background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,0.10);">

          <!-- Header Banner -->
          <tr>
            <td style="background:linear-gradient(135deg,#1a1a2e 0%,#16213e 50%,#0f3460 100%);padding:42px 48px 36px;text-align:center;">
              <p style="margin:0 0 6px 0;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:#e94560;font-family:'Georgia',serif;">Incoming Request</p>
              <h1 style="margin:0;font-size:32px;font-weight:700;color:#ffffff;font-family:'Georgia',serif;letter-spacing:-0.5px;">New Quote Request</h1>
              <div style="width:50px;height:3px;background:#e94560;margin:16px auto 0;border-radius:2px;"></div>
            </td>
          </tr>

          <!-- Alert Strip -->
          <tr>
            <td style="background-color:#e94560;padding:12px 48px;text-align:center;">
              <p style="margin:0;font-size:12px;color:#ffffff;letter-spacing:2px;text-transform:uppercase;font-family:'Georgia',serif;">⚡ Action Required — New Client Enquiry</p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:44px 48px 32px;">

              <p style="margin:0 0 28px 0;font-size:15px;color:#555;line-height:1.7;font-family:'Georgia',serif;">
                Hello Admin, a new quote request has been submitted through your website. Please review the details below and respond to the client promptly.
              </p>

              <!-- Section: Client Info -->
              <p style="margin:0 0 14px 0;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#e94560;font-family:'Georgia',serif;border-bottom:1px solid #f0f0f0;padding-bottom:8px;">
                Client Information
              </p>

              <!-- Name -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;">
                <tr>
                  <td width="38%" style="padding:14px 16px;background:#f8f9fc;border-radius:8px 0 0 8px;">
                    <p style="margin:0;font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1.5px;font-family:'Georgia',serif;">Full Name</p>
                  </td>
                  <td width="62%" style="padding:14px 16px;background:#f0f4f8;border-radius:0 8px 8px 0;border-left:3px solid #e94560;">
                    <p style="margin:0;font-size:15px;color:#1a1a2e;font-weight:600;font-family:'Georgia',serif;">John ${data?.name}</p>
                  </td>
                </tr>
              </table>

              <!-- Email -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:12px;">
                <tr>
                  <td width="38%" style="padding:14px 16px;background:#f8f9fc;border-radius:8px 0 0 8px;">
                    <p style="margin:0;font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1.5px;font-family:'Georgia',serif;">Email Address</p>
                  </td>
                  <td width="62%" style="padding:14px 16px;background:#f0f4f8;border-radius:0 8px 8px 0;border-left:3px solid #e94560;">
                    <a href="mailto:${data?.email}" style="margin:0;font-size:15px;color:#0f3460;font-weight:600;font-family:'Georgia',serif;text-decoration:none;">${data?.email}</a>
                  </td>
                </tr>
              </table>

              <!-- Phone -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px;">
                <tr>
                  <td width="38%" style="padding:14px 16px;background:#f8f9fc;border-radius:8px 0 0 8px;">
                    <p style="margin:0;font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1.5px;font-family:'Georgia',serif;">Phone Number</p>
                  </td>
                  <td width="62%" style="padding:14px 16px;background:#f0f4f8;border-radius:0 8px 8px 0;border-left:3px solid #e94560;">
                    <p style="margin:0;font-size:15px;color:#1a1a2e;font-weight:600;font-family:'Georgia',serif;">${data?.phone}</p>
                  </td>
                </tr>
              </table>

              <!-- Section: Service -->
              <p style="margin:0 0 14px 0;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#e94560;font-family:'Georgia',serif;border-bottom:1px solid #f0f0f0;padding-bottom:8px;">
                Service Requested
              </p>

              <!-- Service -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:28px;">
                <tr>
                  <td width="38%" style="padding:14px 16px;background:#f8f9fc;border-radius:8px 0 0 8px;">
                    <p style="margin:0;font-size:11px;color:#999;text-transform:uppercase;letter-spacing:1.5px;font-family:'Georgia',serif;">Service Type</p>
                  </td>
                  <td width="62%" style="padding:14px 16px;background:#f0f4f8;border-radius:0 8px 8px 0;border-left:3px solid #e94560;">
                    <p style="margin:0;font-size:15px;color:#1a1a2e;font-weight:600;font-family:'Georgia',serif;">${data?.service}</p>
                  </td>
                </tr>
              </table>

              <!-- Section: Notes -->
              <p style="margin:0 0 14px 0;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:#e94560;font-family:'Georgia',serif;border-bottom:1px solid #f0f0f0;padding-bottom:8px;">
                Description / Notes
              </p>

              <!-- Notes Box -->
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:36px;">
                <tr>
                  <td style="padding:20px 22px;background:#f8f9fc;border-radius:8px;border-left:4px solid #e94560;">
                    <p style="margin:0;font-size:14px;color:#444;line-height:1.8;font-family:'Georgia',serif;">
                      ${data?.message}
                    </p>
                  </td>
                </tr>
              </table>

             
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding:0 48px;">
              <div style="height:1px;background:linear-gradient(to right,transparent,#e0e0e0,transparent);"></div>
            </td>
          </tr>

          <!-- Meta info -->
          <!--<tr>
            <td style="padding:20px 48px 16px;">
              <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td>
                    <p style="margin:0;font-size:11px;color:#bbb;font-family:'Georgia',serif;">📅 Received: <span style="color:#888;">Wednesday, 29 April 2026 — 10:45 AM</span></p>
                  </td>
                  <td align="right">
                    <p style="margin:0;font-size:11px;color:#bbb;font-family:'Georgia',serif;">🌐 Source: <span style="color:#888;">Website Contact Form</span></p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>-->

          <!-- Footer -->
          <tr>
            <td style="background:#1a1a2e;padding:24px 48px;text-align:center;border-radius:0 0 12px 12px;">
              <p style="margin:0 0 4px 0;font-size:13px;color:#e94560;font-family:'Georgia',serif;letter-spacing:1px;">${data?.brand_name} &nbsp;·&nbsp;</p>
              <p style="margin:0;font-size:11px;color:#555;font-family:'Georgia',serif;">This is an automated message. Do not reply directly to this email.</p>
            </td>
          </tr>

        </table>
        <!-- /Email Card -->

      </td>
    </tr>
  </table>

</body>
</html>`;
  },

  async cloudEnquiryInformerTemplate(data) {
    return `<!DOCTYPE html>
          <html>
          <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Cloud Calculator Lead</title>
          </head>
          
          <body style="margin:0; padding:0; font-family: Arial, sans-serif; background:#f5f5f7;">
          <table width="100%" cellpadding="0" cellspacing="0" style="padding:20px 0;">
          <tr>
          <td align="center">
          
                  <!-- MAIN CONTAINER -->
          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 20px rgba(0,0,0,0.05);">
          
                    <!-- HEADER -->
          <tr>
          <td style="background:linear-gradient(90deg,#7b2fbe,#e040a0); color:white; padding:20px; text-align:center;">
          <h2 style="margin:0; font-size:20px;">🚀 New Cloud Calculator Lead</h2>
          <p style="margin:5px 0 0; font-size:13px; opacity:0.9;">
                          A user has requested access to the cloud calculator
          </p>
          </td>
          </tr>
          
                    <!-- BODY -->
          <tr>
          <td style="padding:20px;">
          
                      <p style="font-size: 16px; line-height: 1.6; color: #555;">
                              Hello, <br><br>
                              A potential client has just submitted their details to unlock the <strong>Cloud Hosting Calculator</strong>. Here are the lead details for your follow-up:
          </p>
          
                        <!-- USER DETAILS -->
          <table width="100%" cellpadding="8" cellspacing="0" style="border-collapse:collapse; margin-top:10px;">
          <tr style="background:#f9f9fb;">
          <td style="font-weight:bold;">Name</td>
          <td>${data?.name}</td>
          </tr>
          
                          <tr>
          <td style="font-weight:bold;">Company</td>
          <td>${data?.company}</td>
          </tr>
          
                          <tr style="background:#f9f9fb;">
          <td style="font-weight:bold;">Email</td>
          <td>${data?.email}</td>
          </tr>
          
                          <tr>
          <td style="font-weight:bold;">Phone</td>
          <td>${data?.phone}</td>
          </tr>
          
                          <tr style="background:#f9f9fb;">
          <td style="font-weight:bold;">Position</td>
          <td>${data?.position}</td>
          </tr>
          
                        </table>
          </td>
          </tr>
          
                    <!-- FOOTER -->
          <tr>
          <td style="background:#fafafa; text-align:center; padding:15px; font-size:12px; color:#888;">
                        © ${(new Date()).getFullYear()} DCC Cloud • Internal Notification
          </td>
          </tr>
          
                  </table>
          
                </td>
          </tr>
          </table>
          </body>
          </html>`;
  },

  async otpTemplate(data) {
    return `<!DOCTYPE html>
        <html lang="en">
        <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0"> 
        <title>OTP Verification</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { background: #f0f4f8; font-family: Arial, Helvetica, sans-serif; }
          .wrapper { background: #f0f4f8; padding: 40px 20px; }
          .container { max-width: 560px; margin: 0 auto; }
          .header-bar {
            background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
            border-radius: 16px 16px 0 0; padding: 36px 40px 28px; text-align: center;
          }
          .brand { display: inline-flex; align-items: center; gap: 10px; margin-bottom: 6px; }
          .brand-icon {
            width: 36px; height: 36px; background: #e94560;
            border-radius: 8px; display: inline-flex; align-items: center; justify-content: center;
          }
          .brand-name { color: #ffffff; font-size: 20px; font-weight: 700; letter-spacing: 0.5px; }
          .header-tagline { color: #a0aec0; font-size: 13px; margin-top: 4px; }
          .card {
            background: #ffffff; padding: 40px;
            border-left: 1px solid #e2e8f0; border-right: 1px solid #e2e8f0;
          }
          .greeting { font-size: 22px; font-weight: 700; color: #1a202c; margin-bottom: 12px; }
          .intro-text { font-size: 15px; color: #4a5568; line-height: 1.7; margin-bottom: 32px; }
          .otp-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 14px; padding: 28px; text-align: center; margin-bottom: 28px;
          }
          .otp-label {
            color: rgba(255,255,255,0.8); font-size: 12px; font-weight: 600;
            letter-spacing: 2px; text-transform: uppercase; margin-bottom: 14px;
          }
          .otp-code { display: flex;justify-content: center;margin:auto; gap: 8px !important; margin-bottom: 16px; }
          .otp-digit {
               width: 48px;
                height: 58px;
                background: rgba(255,255,255,0.15);
                border: 1.5px solid rgba(255,255,255,0.3);
                border-radius: 10px;
                font-size: 26px;
                font-weight: 800;
                color: #ffffff;
                display: inline-block;
                text-align: center;
                line-height: 58px;
                margin:0 4px;
          }
          .otp-timer { color: rgba(255,255,255,0.75); font-size: 13px; }
          .security-note {
            background: #f7fafc; border: 1px solid #e2e8f0;
            border-left: 3px solid #e94560; border-radius: 8px;
            padding: 16px 18px; margin-bottom: 28px;
          }
          .footer {
            background: #f7fafc; border: 1px solid #e2e8f0;
            border-top: none; border-radius: 0 0 16px 16px;
            padding: 24px 40px; text-align: center;
          }
          .footer-links { display: flex; justify-content: center; gap: 20px; margin-bottom: 14px; }
          .footer-link { font-size: 12px; color: #718096; text-decoration: none; }
          .footer-meta { font-size: 11px; color: #a0aec0; line-height: 1.7; }
        </style>
        </head>
        <body>
        <div class="wrapper">
        <div class="container">
        <div class="header-bar">


        ${data?.brand_name ? `
          <div class="brand"> 
            <span class="brand-name">${data?.brand_name}</span> 
          </div> 
          ` : ''
      }

        <p class="header-tagline">Secure Verification System</p>
        </div>
        <div class="card">
        <p class="greeting">Hello, ${data?.name}</p>
        <p class="intro-text">
                We received a request to verify your identity.
                Use the one-time passcode below. Valid for <strong>10 minutes</strong> only.
        </p>
        <div class="otp-section">
        <p class="otp-label">Your verification code</p>
        <div class="otp-code" style="">
        <!-- Replace each digit below with your dynamic OTP -->
        
        <span class="otp-digit">${data?.otp[0]}</span>
        <span class="otp-digit">${data?.otp[1]}</span>
        <span class="otp-digit">${data?.otp[2]}</span>
        <span class="otp-digit">${data?.otp[3]}</span>
        <span class="otp-digit">${data?.otp[4]}</span>
        <span class="otp-digit">${data?.otp[5]}</span>
        </div>

        ${data?.expired ? `<p class="otp-timer">Expires in ${data?.expired} minutes</p>` : ''
      }

        </div>
        <div class="security-note">
        <strong style="font-size:13px;color:#2d3748;">&#128274; Security reminder</strong><br>
        <ul style="list-style:none;margin-top:8px;">
        <li style="font-size:13px;color:#718096;padding-left:14px;position:relative;">
        &#8226; Never share this code with anyone.
        </li>
        <li style="font-size:13px;color:#718096;padding-left:14px;">
        &#8226; We will never ask for your OTP via phone or chat.
        </li>
        <li style="font-size:13px;color:#718096;padding-left:14px;">
        &#8226; If you didn't request this, please ignore this email.
        </li>
        </ul>
        </div>

        ${data?.contact ? `
            <p style="text-align:center;font-size:13px;color:#718096;">
                  Need help? <a href=${data?.contact} style="color:#667eea;font-weight:600;">Contact Support</a>
          </p>
          
          ` : ''
      } 
        </div> 
        </div>
        </div>
        </body>
        </html>`;
  },

  async contactHTMLTemplate(data) {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>New Contact Form Submission</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; padding: 20px; border-radius: 8px;">
    <h2 style="color: #333;">New Contact Submission</h2>
    <p>A new contact form has been submitted. Details:</p>
    <table style="width: 100%; border-collapse: collapse;">
      <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Name:</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">\${data?.name}</td></tr>
      <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Email:</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">\${data?.email}</td></tr>
      <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Phone:</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">\${data?.phone}</td></tr>
      <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Company:</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">\${data?.company_name}</td></tr>
      <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Solution of Interest:</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">\${data?.solution_of_interest || 'N/A'}</td></tr>
      <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Industry:</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">\${data?.industry || 'N/A'}</td></tr>
      <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Message:</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">\${data?.message}</td></tr>
    </table>
  </div>
</body>
</html>`;
  },

  async contactAckHTMLTemplate(data) {
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Thank you for contacting us</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: #fff; padding: 20px; border-radius: 8px;">
    <h2 style="color: #333;">Thank you for contacting Double Click</h2>
    <p>Hi \${data?.name},</p>
    <p>We have successfully received your contact form submission. Our team will review your inquiry and get back to you shortly.</p>
    <p><strong>Your Message:</strong><br/>\${data?.message}</p>
    <br/>
    <p>Best Regards,<br/>The Double Click Team</p>
  </div>
</body>
</html>`;
  },

});