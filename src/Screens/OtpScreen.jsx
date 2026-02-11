import { useEffect, useState } from "react";
import { generateOtp, validateOtp } from "../Services/OtpManager";

const RESEND_COOLDOWN = 30;

const OtpScreen = ({ email, onSuccess }) => {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN);

  useEffect(() => {
    if (cooldown === 0) return;

    const timer = setInterval(() => {
      setCooldown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [cooldown]);

  const handleVerify = () => {
    const result = validateOtp(email, otp);

    if (result.success) {
      onSuccess();
    } else {
      setError(result.message);
    }
  };

  const handleResend = () => {
    const newOtp = generateOtp(email);
    console.log("Resent OTP:", newOtp);

    setCooldown(RESEND_COOLDOWN);
    setError("");
    setOtp("");
  };

return (
  <div className="p-6">
    <h2 className="text-xl font-semibold">Verify OTP</h2>
    <p className="text-sm text-gray-600">{email}</p>

    <input
      className="w-full p-3 mt-4 border rounded text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
      placeholder="6-digit OTP"
      value={otp}
      onChange={(e) => setOtp(e.target.value)}
    />

    <button
      onClick={handleVerify}
      className="w-full p-3 mt-4 border rounded bg-green-600 text-white focus:ring-2 focus:ring-green-500"
    >
      Verify OTP
    </button>

    <button
      onClick={handleResend}
      disabled={cooldown > 0}
      className="w-full p-3 mt-3 border rounded bg-blue-600 text-white disabled:bg-gray-400"
    >
      {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
    </button>

    {error && (
      <p className="mt-3 text-lg text-red-600">{error}</p>
    )}
  </div>
);
};
export default OtpScreen;
