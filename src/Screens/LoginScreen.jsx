import { useState } from "react";
import { generateOtp } from "../Services/OtpManager";

const LoginScreen = ({ onOtpSent }) => {
  const [email, setEmail] = useState("");

  const handleSendOtp = () => {
    if (!email) return;

    const otp = generateOtp(email);
    console.log("your OTP is :", otp);

    onOtpSent(email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">
          !!Welcome!!
        </h2>
        <p className="text-md text-gray-500 mb-6 text-center">
          Login using your email to receive an OTP
        </p>

        <input
          type="email"
          className="w-full p-3 border rounded text-black placeholder-gray-400 focus:ring-2 focus:ring-blue-500"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          onClick={handleSendOtp}
          className="w-full p-3 mt-4 border rounded bg-blue-600 text-white focus:ring-2 focus:ring-blue-500"
        >
          Send OTP
        </button>
      </div>
    </div>
  );
};

export default LoginScreen;
