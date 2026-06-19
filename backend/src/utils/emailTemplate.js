const getEnquiryEmailHTML = ({ name, email, phone, company_name, message }) => {
  const timestamp = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "short",
  });

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>New Enquiry - Ramdas Power Innovations</title>
    </head>
    <body style="margin:0;padding:0;background-color:#f4f4f4;font-family:Arial,sans-serif;">
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:30px 0;">
        <tr>
          <td align="center">
            <table width="620" cellpadding="0" cellspacing="0"
              style="background:#ffffff;border-radius:8px;overflow:hidden;
                     box-shadow:0 2px 8px rgba(0,0,0,0.1);">

              <!-- Header -->
              <tr>
                <td style="background:#f26b31;padding:28px 32px;">
                  <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;
                              letter-spacing:0.5px;">
                    New Enquiry Received
                  </h1>
                  <p style="margin:6px 0 0;color:#ffe0cc;font-size:13px;">
                    Ramdas Power Innovations — Website Contact Form
                  </p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding:32px;">
                  <p style="margin:0 0 24px;color:#555;font-size:14px;line-height:1.6;">
                    You have received a new enquiry from your website. Details are below:
                  </p>

                  <!-- Details Table -->
                  <table width="100%" cellpadding="0" cellspacing="0"
                    style="border-collapse:collapse;font-size:14px;">
                    <tr style="background:#fff8f4;">
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;
                                  font-weight:700;color:#f26b31;width:38%;">
                        Full Name
                      </td>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;color:#333;">
                        ${name}
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;
                                  font-weight:700;color:#f26b31;">
                        Email Address
                      </td>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;color:#333;">
                        <a href="mailto:${email}" style="color:#f26b31;text-decoration:none;">
                          ${email}
                        </a>
                      </td>
                    </tr>
                    <tr style="background:#fff8f4;">
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;
                                  font-weight:700;color:#f26b31;">
                        Phone Number
                      </td>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;color:#333;">
                        ${phone}
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;
                                  font-weight:700;color:#f26b31;">
                        Company Name
                      </td>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;color:#333;">
                        ${company_name}
                      </td>
                    </tr>
                    <tr style="background:#fff8f4;">
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;
                                  font-weight:700;color:#f26b31;vertical-align:top;">
                        Message
                      </td>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;
                                  color:#333;line-height:1.7;">
                        ${message.replace(/\n/g, "<br/>")}
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;
                                  font-weight:700;color:#f26b31;">
                        Received On
                      </td>
                      <td style="padding:12px 16px;border:1px solid #ffe0cc;color:#333;">
                        ${timestamp} (IST)
                      </td>
                    </tr>
                  </table>

                  <p style="margin:28px 0 0;color:#999;font-size:12px;text-align:center;">
                    This email was automatically generated from the contact form on
                    <a href="https://ramdaspower.com" style="color:#f26b31;">
                      ramdaspower.com
                    </a>
                  </p>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="background:#f9f9f9;padding:18px 32px;border-top:1px solid #eee;
                            text-align:center;">
                  <p style="margin:0;color:#aaa;font-size:11px;">
                    &copy; ${new Date().getFullYear()} Ramdas Power Innovations &mdash;
                    54/2/16 &amp; 54/2/18, Siddharth Farms, Lasudia Mori,
                    Dewas Naka, Indore &ndash; 452010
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
};

module.exports = { getEnquiryEmailHTML };
