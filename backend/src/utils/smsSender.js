const https = require("https");

/**
 * Send OTP SMS via Fast2SMS
 * Agar API key nahi hai to console mein OTP print karta hai (dev mode)
 */
async function sendOtpSms(phone, otp) {
  const apiKey = process.env.FAST2SMS_API_KEY;

  // Dev fallback — console mein OTP dikhao
  if (!apiKey || apiKey === "your_fast2sms_api_key_here") {
    console.log(`\n🔐 [DEV MODE] OTP for ${phone}: ${otp}\n`);
    return { success: true, dev: true };
  }

  const message = `Your Ramdas Power admin login OTP is: ${otp}. Valid for ${process.env.OTP_EXPIRES_MINUTES || 5} minutes. Do not share.`;

  const payload = JSON.stringify({
    route: "q",
    message,
    language: "english",
    flash: 0,
    numbers: String(phone),
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "www.fast2sms.com",
        path: "/dev/bulkV2",
        method: "POST",
        headers: {
          authorization: apiKey,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            const json = JSON.parse(data);
            if (json.return === true) {
              resolve({ success: true });
            } else {
              reject(new Error(json.message?.[0] || "SMS send failed"));
            }
          } catch {
            reject(new Error("SMS service response parse error"));
          }
        });
      }
    );
    req.on("error", (err) => reject(err));
    req.write(payload);
    req.end();
  });
}

module.exports = { sendOtpSms };
