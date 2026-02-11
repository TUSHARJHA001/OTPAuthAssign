import { logEvent } from "../Services/Analytics";
import { useSessionTimerHook } from "../Hooks/useSessionTimerHook";

const SessionScreen = ({ startTime, onLogout }) => {
  const duration = useSessionTimerHook(startTime);

  const handleLogout = () => {
    logEvent("LOGOUT");
    onLogout();
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Session Active</h2>

      <p className="mt-2 text-sm text-gray-600">
        Started at {new Date(startTime).toLocaleTimeString()}
      </p>

      <p className="mt-1 text-sm">
        Duration: <span className="font-medium">{duration}</span>
      </p>

      <button
        onClick={handleLogout}
        className="w-full p-3 mt-4 border rounded bg-red-600 text-white focus:ring-2 focus:ring-red-500"
      >
        Logout
      </button>
    </div>
  );
};

export default SessionScreen;
