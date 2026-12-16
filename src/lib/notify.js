import { toast } from "react-toastify";

// One place for toasts (React Toastify).
export const notify = {
  success: (msg) => toast.success(msg),
  error: (msg) => toast.error(msg),
  info: (msg) => toast.info(msg),
};
