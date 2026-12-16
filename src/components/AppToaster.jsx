"use client";
import { ToastContainer } from "react-toastify";
import { useTheme } from "@/components/ThemeProvider";

export default function AppToaster() {
  const { theme } = useTheme();
  return <ToastContainer position="top-center" autoClose={2800} theme={theme === "dark" ? "dark" : "light"} />;
}
