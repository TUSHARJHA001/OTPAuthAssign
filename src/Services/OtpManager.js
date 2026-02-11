import { logEvent } from "./Analytics";

const STORAGE_KEY = "otp_store";

const getStore = () =>
  JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

const saveStore = (store) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));

export const generateOtp = (email) => {
  const store = getStore();
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  store[email] = {
    code: otp,
    expiresAt: Date.now() + 60000,
    attemptsLeft: 3,
  };

  saveStore(store);
  logEvent("OTP_GENERATED", { email });

  return otp; // returned only for demo/testing
};

export const validateOtp = (email, inputOtp) => {
  const store = getStore();
  const record = store[email];

  if (!record) {
    logEvent("OTP_FAILURE", { reason: "NO_OTP", email });
    return { success: false, message: "No OTP found" };
  }

  if (Date.now() > record.expiresAt) {
    delete store[email];
    saveStore(store);
    logEvent("OTP_FAILURE", { reason: "EXPIRED", email });
    return { success: false, message: "OTP expired" };
  }

  if (record.attemptsLeft <= 0) {
    delete store[email];
    saveStore(store);
    logEvent("OTP_FAILURE", { reason: "MAX_ATTEMPTS", email });
    return { success: false, message: "Maximum attempts exceeded" };
  }

  if (record.code !== inputOtp) {
    record.attemptsLeft -= 1;
    store[email] = record;
    saveStore(store);
    logEvent("OTP_FAILURE", { reason: "WRONG_OTP", email });
    return { success: false, message: "Incorrect OTP" };
  }

  delete store[email];
  saveStore(store);
  logEvent("OTP_SUCCESS", { email });

  return { success: true };
};
