export const logEvent = (event, payload = {}) => {
  const logs = JSON.parse(localStorage.getItem("event_logs")) || [];

  logs.push({
    event,
    payload,
    timestamp: new Date().toISOString(),
  });

  localStorage.setItem("event_logs", JSON.stringify(logs));
};
