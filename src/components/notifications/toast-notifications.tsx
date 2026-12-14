"use client";

import { ToastContainer } from "react-toastify";

export function ToastNotifications() {
  return (
    <ToastContainer
      position="top-right"
      autoClose={4000}
      closeOnClick
      newestOnTop
      pauseOnFocusLoss
      pauseOnHover
      theme="light"
    />
  );
}
