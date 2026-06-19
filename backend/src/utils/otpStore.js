// In-memory OTP store: username → { otp, expiry }
// Clears itself automatically after expiry check
const store = new Map();

const EXPIRY_MS = (Number(process.env.OTP_EXPIRES_MINUTES) || 5) * 60 * 1000;

function setOtp(username, otp) {
  store.set(username.toLowerCase(), {
    otp: String(otp),
    expiry: Date.now() + EXPIRY_MS,
  });
}

function verifyOtp(username, otp) {
  const entry = store.get(username.toLowerCase());
  if (!entry) return { valid: false, reason: "OTP not found. Please request a new OTP." };
  if (Date.now() > entry.expiry) {
    store.delete(username.toLowerCase());
    return { valid: false, reason: "OTP expired. Please request a new OTP." };
  }
  if (entry.otp !== String(otp).trim()) {
    return { valid: false, reason: "Invalid OTP. Please try again." };
  }
  store.delete(username.toLowerCase()); // single-use
  return { valid: true };
}

function clearOtp(username) {
  store.delete(username.toLowerCase());
}

module.exports = { setOtp, verifyOtp, clearOtp };
