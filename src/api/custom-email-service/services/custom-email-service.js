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
    const now = new Date();
    const submittedDate = now.toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Africa/Dar_es_Salaam' });
    const submittedTime = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Africa/Dar_es_Salaam' });
    const submittedAt = `${submittedDate} at ${submittedTime} (EAT)`;
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Enquiry – Double Click Consulting Limited</title>
  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
  <style>
    /* ===== RESPONSIVE STYLES ===== */
    @media only screen and (max-width: 480px) {
      .email-container { width: 100% !important; border-radius: 0 !important; }
      .header-cell { padding: 28px 20px 24px 20px !important; }
      .header-title { font-size: 18px !important; }
      .header-logo { width: 46px !important; height: 46px !important; line-height: 46px !important; }
      .header-logo-text { font-size: 22px !important; }
      .badge-cell { padding: 20px 16px 0 16px !important; }
      .badge-inner { padding: 12px 14px !important; }
      .badge-icon { width: 34px !important; height: 34px !important; line-height: 34px !important; }
      .badge-title { font-size: 14px !important; }
      .badge-date { font-size: 12px !important; }
      .details-cell { padding: 20px 16px 8px 16px !important; }
      .detail-label { padding: 10px 12px !important; font-size: 12px !important; }
      .detail-value { padding: 10px 12px !important; font-size: 13px !important; }
      .message-cell { padding: 16px 16px 24px 16px !important; }
      .message-box { padding: 14px 16px !important; }
      .cta-cell { padding: 0 16px 24px 16px !important; }
      .cta-btn { display: block !important; text-align: center !important; padding: 14px 20px !important; }
      .divider-cell { padding: 0 16px !important; }
      .footer-cell { padding: 20px 16px 24px 16px !important; }
    }
    @media only screen and (min-width: 481px) and (max-width: 620px) {
      .email-container { width: 100% !important; }
      .header-cell { padding: 32px 28px 28px 28px !important; }
      .badge-cell { padding: 24px 24px 0 24px !important; }
      .details-cell { padding: 22px 24px 8px 24px !important; }
      .message-cell { padding: 18px 24px 28px 24px !important; }
      .cta-cell { padding: 0 24px 28px 24px !important; }
      .divider-cell { padding: 0 24px !important; }
      .footer-cell { padding: 22px 24px 28px 24px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#eef1f7;font-family:'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#eef1f7;padding:32px 16px;">
    <tr>
      <td align="center">

        <!-- Email container -->
        <table role="presentation" width="620" cellpadding="0" cellspacing="0" style="max-width:620px;width:100%;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,0.08);">

          <!-- ===== HEADER with gradient ===== -->
          <tr>
            <td class="header-cell" style="background:linear-gradient(135deg,#1a1f36 0%,#2d3561 50%,#4f6ef7 100%);padding:40px 40px 32px 40px;text-align:center;">
              <!-- Company Logo / Name -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding-bottom:8px;">
                    <div class="header-logo" style="width:56px;height:56px;border-radius:14px;background:rgba(255,255,255,0.15);display:inline-block;line-height:56px;text-align:center;">
                      <span class="header-logo-text" style="font-size:28px;font-weight:800;color:#ffffff;letter-spacing:-1px;">DC</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-bottom:4px;">
                    <h1 class="header-title" style="margin:0;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:0.5px;">Double Click Consulting Limited</h1>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ===== NOTIFICATION BADGE ===== -->
          <tr>
            <td class="badge-cell" style="background-color:#ffffff;padding:28px 40px 0 40px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="badge-inner" style="background:linear-gradient(135deg,#e8f0fe 0%,#f0f4ff 100%);border-radius:12px;padding:16px 20px;border-left:4px solid #4f6ef7;">
                    <table role="presentation" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="vertical-align:middle;padding-right:14px;">
                          <div class="badge-icon" style="width:40px;height:40px;border-radius:50%;background:#4f6ef7;text-align:center;line-height:40px;">
                            <span style="font-size:18px;color:#ffffff;">&#9993;</span>
                          </div>
                        </td>
                        <td style="vertical-align:middle;">
                          <p class="badge-title" style="margin:0;font-size:16px;font-weight:700;color:#1a1f36;">New Website Enquiry Received</p>
                          <p class="badge-date" style="margin:4px 0 0 0;font-size:13px;color:#6b7294;">&#128197; ${submittedAt}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ===== CONTACT DETAILS ===== -->
          <tr>
            <td class="details-cell" style="background-color:#ffffff;padding:24px 40px 8px 40px;">
              <p style="margin:0 0 16px 0;font-size:13px;font-weight:600;color:#6b7294;text-transform:uppercase;letter-spacing:1.5px;">Contact Details</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-radius:12px;overflow:hidden;border:1px solid #e8ebf3;">
                <!-- Name -->
                <tr>
                  <td style="padding:14px 16px;background-color:#fafbfe;width:42%;border-bottom:1px solid #e8ebf3;">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                      <td style="vertical-align:middle;padding-right:10px;"><span style="font-size:16px;">&#128100;</span></td>
                      <td style="vertical-align:middle;"><span style="font-size:13px;font-weight:600;color:#1a1f36;">Full Name</span></td>
                    </tr></table>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;border-bottom:1px solid #e8ebf3;">
                    <span style="font-size:14px;color:#2d3561;font-weight:500;">${data?.name || '—'}</span>
                  </td>
                </tr>
                <!-- Email -->
                <tr>
                  <td style="padding:14px 16px;background-color:#fafbfe;border-bottom:1px solid #e8ebf3;">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                      <td style="vertical-align:middle;padding-right:10px;"><span style="font-size:16px;">&#9993;</span></td>
                      <td style="vertical-align:middle;"><span style="font-size:13px;font-weight:600;color:#1a1f36;">Email Address</span></td>
                    </tr></table>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;border-bottom:1px solid #e8ebf3;">
                    <a href="mailto:${data?.email}" style="font-size:14px;color:#4f6ef7;text-decoration:none;font-weight:500;">${data?.email || '—'}</a>
                  </td>
                </tr>
                <!-- Phone -->
                <tr>
                  <td style="padding:14px 16px;background-color:#fafbfe;border-bottom:1px solid #e8ebf3;">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                      <td style="vertical-align:middle;padding-right:10px;"><span style="font-size:16px;">&#128222;</span></td>
                      <td style="vertical-align:middle;"><span style="font-size:13px;font-weight:600;color:#1a1f36;">Phone Number</span></td>
                    </tr></table>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;border-bottom:1px solid #e8ebf3;">
                    <a href="tel:${data?.phone}" style="font-size:14px;color:#4f6ef7;text-decoration:none;font-weight:500;">${data?.phone || '—'}</a>
                  </td>
                </tr>
                <!-- Company -->
                <tr>
                  <td style="padding:14px 16px;background-color:#fafbfe;border-bottom:1px solid #e8ebf3;">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                      <td style="vertical-align:middle;padding-right:10px;"><span style="font-size:16px;">&#127970;</span></td>
                      <td style="vertical-align:middle;"><span style="font-size:13px;font-weight:600;color:#1a1f36;">Company</span></td>
                    </tr></table>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;border-bottom:1px solid #e8ebf3;">
                    <span style="font-size:14px;color:#2d3561;font-weight:500;">${data?.company_name || '—'}</span>
                  </td>
                </tr>
                <!-- Solution of Interest -->
                <tr>
                  <td style="padding:14px 16px;background-color:#fafbfe;border-bottom:1px solid #e8ebf3;">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                      <td style="vertical-align:middle;padding-right:10px;"><span style="font-size:16px;">&#128161;</span></td>
                      <td style="vertical-align:middle;"><span style="font-size:13px;font-weight:600;color:#1a1f36;">Solution of Interest</span></td>
                    </tr></table>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;border-bottom:1px solid #e8ebf3;">
                    <span style="display:inline-block;padding:4px 12px;border-radius:20px;background:#e8f0fe;color:#4f6ef7;font-size:13px;font-weight:600;">${data?.solution_of_interest || 'N/A'}</span>
                  </td>
                </tr>
                <!-- Industry -->
                <tr>
                  <td style="padding:14px 16px;background-color:#fafbfe;">
                    <table role="presentation" cellpadding="0" cellspacing="0"><tr>
                      <td style="vertical-align:middle;padding-right:10px;"><span style="font-size:16px;">&#127981;</span></td>
                      <td style="vertical-align:middle;"><span style="font-size:13px;font-weight:600;color:#1a1f36;">Industry</span></td>
                    </tr></table>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;">
                    <span style="display:inline-block;padding:4px 12px;border-radius:20px;background:#f0faf0;color:#2d8a4e;font-size:13px;font-weight:600;">${data?.industry || 'N/A'}</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ===== MESSAGE SECTION ===== -->
          <tr>
            <td class="message-cell" style="background-color:#ffffff;padding:20px 40px 32px 40px;">
              <p style="margin:0 0 12px 0;font-size:13px;font-weight:600;color:#6b7294;text-transform:uppercase;letter-spacing:1.5px;">&#128172; Message</p>
              <div class="message-box" style="background:#f8f9fc;border-radius:12px;padding:20px 24px;border:1px solid #e8ebf3;">
                <p style="margin:0;font-size:14px;line-height:1.7;color:#3a3f5c;white-space:pre-wrap;">${data?.message || 'No message provided.'}</p>
              </div>
            </td>
          </tr>


          <!-- ===== DIVIDER ===== -->
          <tr>
            <td class="divider-cell" style="background-color:#ffffff;padding:0 40px;">
              <div style="height:1px;background:linear-gradient(90deg,transparent,#e8ebf3,transparent);"></div>
            </td>
          </tr>

          <!-- ===== FOOTER ===== -->
          <tr>
            <td class="footer-cell" style="background-color:#ffffff;padding:24px 40px 32px 40px;border-radius:0 0 16px 16px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <p style="margin:0 0 4px 0;font-size:14px;font-weight:700;color:#1a1f36;">Double Click Consulting Limited</p>
                    <p style="margin:0 0 12px 0;font-size:12px;color:#9ca3c4;">Empowering businesses through innovative digital solutions</p>
                    <p style="margin:0;font-size:12px;color:#9ca3c4;">
                      &#127760; <a href="https://www.doubleclick.co.tz" style="color:#4f6ef7;text-decoration:none;">www.doubleclick.co.tz</a>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top:16px;">
                    <p style="margin:0;font-size:11px;color:#c0c5db;">This is an automated notification from your website contact form.</p>
                    <p style="margin:4px 0 0 0;font-size:11px;color:#c0c5db;">&copy; ${new Date().getFullYear()} Double Click Consulting Limited. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- /Email container -->

      </td>
    </tr>
  </table>
  <!-- /Outer wrapper -->

</body>
</html>`;
  },

  async contactAckHTMLTemplate(data) {
    const firstName = data?.name?.split(' ')[0] || 'there';
    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You – Double Click Consulting Limited</title>
  <!--[if mso]><noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript><![endif]-->
  <style>
    @media only screen and (max-width: 480px) {
      .ack-container { width: 100% !important; border-radius: 0 !important; }
      .ack-header { padding: 28px 20px 24px 20px !important; }
      .ack-header-title { font-size: 18px !important; }
      .ack-logo { width: 46px !important; height: 46px !important; line-height: 46px !important; }
      .ack-logo-text { font-size: 22px !important; }
      .ack-greeting { padding: 24px 20px 0 20px !important; }
      .ack-greeting-title { font-size: 22px !important; }
      .ack-body { padding: 20px 20px 0 20px !important; }
      .ack-summary { padding: 20px 20px 0 20px !important; }
      .ack-summary-box { padding: 16px !important; }
      .ack-steps { padding: 20px 20px 24px 20px !important; }
      .ack-step-row td { padding: 8px 10px !important; }
      .ack-cta-cell { padding: 0 20px 24px 20px !important; }
      .ack-cta-btn { display: block !important; text-align: center !important; padding: 14px 20px !important; }
      .ack-divider { padding: 0 20px !important; }
      .ack-footer { padding: 20px 20px 24px 20px !important; }
    }
    @media only screen and (min-width: 481px) and (max-width: 620px) {
      .ack-container { width: 100% !important; }
      .ack-header { padding: 32px 28px 28px 28px !important; }
      .ack-greeting { padding: 28px 28px 0 28px !important; }
      .ack-body { padding: 22px 28px 0 28px !important; }
      .ack-summary { padding: 22px 28px 0 28px !important; }
      .ack-steps { padding: 22px 28px 28px 28px !important; }
      .ack-cta-cell { padding: 0 28px 28px 28px !important; }
      .ack-divider { padding: 0 28px !important; }
      .ack-footer { padding: 22px 28px 28px 28px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#eef1f7;font-family:'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased;">

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#eef1f7;padding:32px 16px;">
    <tr>
      <td align="center">

        <!-- Email container -->
        <table class="ack-container" role="presentation" width="620" cellpadding="0" cellspacing="0" style="max-width:620px;width:100%;border-radius:16px;overflow:hidden;box-shadow:0 8px 30px rgba(0,0,0,0.08);">

          <!-- ===== HEADER ===== -->
          <tr>
            <td class="ack-header" style="background:linear-gradient(135deg,#1a1f36 0%,#2d3561 50%,#4f6ef7 100%);padding:40px 40px 32px 40px;text-align:center;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center" style="padding-bottom:8px;">
                    <div class="ack-logo" style="width:56px;height:56px;border-radius:14px;background:rgba(255,255,255,0.15);display:inline-block;line-height:56px;text-align:center;">
                      <span class="ack-logo-text" style="font-size:28px;font-weight:800;color:#ffffff;letter-spacing:-1px;">DC</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td align="center">
                    <h1 class="ack-header-title" style="margin:0;font-size:22px;font-weight:700;color:#ffffff;letter-spacing:0.5px;">Double Click Consulting Limited</h1>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ===== GREETING ===== -->
          <tr>
            <td class="ack-greeting" style="background-color:#ffffff;padding:32px 40px 0 40px;text-align:center;">
              <div style="width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,#e8f0fe 0%,#d0e0ff 100%);display:inline-block;line-height:64px;text-align:center;margin-bottom:16px;">
                <span style="font-size:30px;">&#9989;</span>
              </div>
              <h2 class="ack-greeting-title" style="margin:0 0 8px 0;font-size:24px;font-weight:700;color:#1a1f36;">Thank You, ${firstName}!</h2>
              <p style="margin:0;font-size:15px;color:#6b7294;line-height:1.5;">We've received your enquiry and appreciate you reaching out to us.</p>
            </td>
          </tr>

          <!-- ===== BODY TEXT ===== -->
          <tr>
            <td class="ack-body" style="background-color:#ffffff;padding:24px 40px 0 40px;">
              <p style="margin:0;font-size:14px;line-height:1.7;color:#3a3f5c;">
                Hi <strong>${firstName}</strong>,
              </p>
              <p style="margin:12px 0 0 0;font-size:14px;line-height:1.7;color:#3a3f5c;">
                Your message has been successfully submitted. A member of our team will review your enquiry and get back to you as soon as possible — typically within <strong>24 business hours</strong>.
              </p>
            </td>
          </tr>

          <!-- ===== YOUR SUBMISSION SUMMARY ===== -->
          <tr>
            <td class="ack-summary" style="background-color:#ffffff;padding:24px 40px 0 40px;">
              <p style="margin:0 0 12px 0;font-size:13px;font-weight:600;color:#6b7294;text-transform:uppercase;letter-spacing:1.5px;">&#128203; Your Submission</p>
              <div class="ack-summary-box" style="background:#f8f9fc;border-radius:12px;padding:20px 24px;border:1px solid #e8ebf3;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:0 0 10px 0;font-size:13px;color:#6b7294;font-weight:600;">Name</td>
                    <td style="padding:0 0 10px 0;font-size:14px;color:#2d3561;font-weight:500;text-align:right;">${data?.name || '—'}</td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-top:1px solid #e8ebf3;font-size:13px;color:#6b7294;font-weight:600;">Email</td>
                    <td style="padding:10px 0;border-top:1px solid #e8ebf3;font-size:14px;color:#4f6ef7;font-weight:500;text-align:right;">${data?.email || '—'}</td>
                  </tr>
                  ${data?.solution_of_interest ? `<tr>
                    <td style="padding:10px 0;border-top:1px solid #e8ebf3;font-size:13px;color:#6b7294;font-weight:600;">Solution of Interest</td>
                    <td style="padding:10px 0;border-top:1px solid #e8ebf3;font-size:14px;color:#2d3561;font-weight:500;text-align:right;">${data.solution_of_interest}</td>
                  </tr>` : ''}
                  <tr>
                    <td colspan="2" style="padding:12px 0 0 0;border-top:1px solid #e8ebf3;">
                      <p style="margin:0 0 4px 0;font-size:13px;color:#6b7294;font-weight:600;">Your Message</p>
                      <p style="margin:0;font-size:14px;line-height:1.6;color:#3a3f5c;white-space:pre-wrap;">${data?.message || 'No message provided.'}</p>
                    </td>
                  </tr>
                </table>
              </div>
            </td>
          </tr>

          <!-- ===== WHAT HAPPENS NEXT ===== -->
          <tr>
            <td class="ack-steps" style="background-color:#ffffff;padding:24px 40px 32px 40px;">
              <p style="margin:0 0 16px 0;font-size:13px;font-weight:600;color:#6b7294;text-transform:uppercase;letter-spacing:1.5px;">&#128640; What Happens Next</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-radius:12px;overflow:hidden;border:1px solid #e8ebf3;">
                <tr class="ack-step-row">
                  <td style="padding:14px 16px;background-color:#fafbfe;width:44px;border-bottom:1px solid #e8ebf3;vertical-align:top;text-align:center;">
                    <div style="width:28px;height:28px;border-radius:50%;background:#4f6ef7;display:inline-block;line-height:28px;text-align:center;">
                      <span style="font-size:13px;font-weight:700;color:#ffffff;">1</span>
                    </div>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;border-bottom:1px solid #e8ebf3;">
                    <p style="margin:0;font-size:14px;font-weight:600;color:#1a1f36;">Enquiry Received</p>
                    <p style="margin:4px 0 0 0;font-size:13px;color:#6b7294;line-height:1.5;">Your submission has been logged and forwarded to our consulting team.</p>
                  </td>
                </tr>
                <tr class="ack-step-row">
                  <td style="padding:14px 16px;background-color:#fafbfe;border-bottom:1px solid #e8ebf3;vertical-align:top;text-align:center;">
                    <div style="width:28px;height:28px;border-radius:50%;background:#e8f0fe;display:inline-block;line-height:28px;text-align:center;">
                      <span style="font-size:13px;font-weight:700;color:#4f6ef7;">2</span>
                    </div>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;border-bottom:1px solid #e8ebf3;">
                    <p style="margin:0;font-size:14px;font-weight:600;color:#1a1f36;">Team Review</p>
                    <p style="margin:4px 0 0 0;font-size:13px;color:#6b7294;line-height:1.5;">A specialist will review your requirements and prepare a tailored response.</p>
                  </td>
                </tr>
                <tr class="ack-step-row">
                  <td style="padding:14px 16px;background-color:#fafbfe;vertical-align:top;text-align:center;">
                    <div style="width:28px;height:28px;border-radius:50%;background:#e8f0fe;display:inline-block;line-height:28px;text-align:center;">
                      <span style="font-size:13px;font-weight:700;color:#4f6ef7;">3</span>
                    </div>
                  </td>
                  <td style="padding:14px 16px;background-color:#ffffff;">
                    <p style="margin:0;font-size:14px;font-weight:600;color:#1a1f36;">Personal Follow-Up</p>
                    <p style="margin:4px 0 0 0;font-size:13px;color:#6b7294;line-height:1.5;">We'll reach out via email or phone within 24 business hours.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ===== CTA BUTTON ===== -->
          <tr>
            <td class="ack-cta-cell" style="background-color:#ffffff;padding:0 40px 32px 40px;text-align:center;">
              <a class="ack-cta-btn" href="https://www.doubleclick.co.tz" style="display:inline-block;padding:14px 36px;background:linear-gradient(135deg,#4f6ef7 0%,#6c8cff 100%);color:#ffffff;text-decoration:none;border-radius:8px;font-size:14px;font-weight:700;letter-spacing:0.3px;box-shadow:0 4px 14px rgba(79,110,247,0.35);">
                Visit Our Website &rarr;
              </a>
            </td>
          </tr>

          <!-- ===== DIVIDER ===== -->
          <tr>
            <td class="ack-divider" style="background-color:#ffffff;padding:0 40px;">
              <div style="height:1px;background:linear-gradient(90deg,transparent,#e8ebf3,transparent);"></div>
            </td>
          </tr>

          <!-- ===== FOOTER ===== -->
          <tr>
            <td class="ack-footer" style="background-color:#ffffff;padding:24px 40px 32px 40px;border-radius:0 0 16px 16px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <p style="margin:0 0 4px 0;font-size:14px;font-weight:700;color:#1a1f36;">Double Click Consulting Limited</p>
                    <p style="margin:0 0 12px 0;font-size:12px;color:#9ca3c4;">Empowering businesses through innovative digital solutions</p>
                    <p style="margin:0;font-size:12px;color:#9ca3c4;">
                      &#127760; <a href="https://www.doubleclick.co.tz" style="color:#4f6ef7;text-decoration:none;">www.doubleclick.co.tz</a>
                    </p>
                  </td>
                </tr>
                <tr>
                  <td align="center" style="padding-top:16px;">
                    <p style="margin:0;font-size:11px;color:#c0c5db;">You are receiving this email because you submitted an enquiry on our website.</p>
                    <p style="margin:4px 0 0 0;font-size:11px;color:#c0c5db;">&copy; ${new Date().getFullYear()} Double Click Consulting Limited. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- /Email container -->

      </td>
    </tr>
  </table>
  <!-- /Outer wrapper -->

</body>
</html>`;
  },

});