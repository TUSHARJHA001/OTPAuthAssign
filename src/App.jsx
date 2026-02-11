import { useState } from "react";
import LoginScreen from "./Screens/LoginScreen";
import OtpScreen from "./Screens/OtpScreen";
import SessionScreen from "./Screens/SessionScreen";

const App = () => {
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");
  const [sessionBegin, setSessionBegin] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to -br from-indigo-50 via-blue-50 to-purple-100 transition-all duration-300">
      
      <header className="p-6 text-center">
        <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
          OTP Authrorization React Assignment
        </h1>
        <p className="text-lg text-gray-800 tracking-tight mt-1">
          Secure login using email & OTP
        </p>
      </header>

      {/* Screen Container */}
      <main className="flex flex-col items-center justify-center p-4">
        {step === "login" && (
          <LoginScreen
            onOtpSent={(email) => {
              setEmail(email);
              setStep("otp");
            }}
          />
        )}

        {step === "otp" && (
          <OtpScreen
            email={email}
            onSuccess={() => {
              setSessionBegin(Date.now());
              setStep("session");
            }}
          />
        )}

        {step === "session" && (
          <SessionScreen
            startTime={sessionBegin}
            onLogout={() => {
              setEmail("");
              setSessionBegin(null);
              setStep("login");
            }}
          />
        )}
      </main>
    </div>
  );
};

export default App;
