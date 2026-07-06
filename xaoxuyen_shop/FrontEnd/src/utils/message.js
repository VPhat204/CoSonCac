let toastId = 0;
const listeners = new Set();
const confirmListeners = new Set();

const addToast = (type, text, duration = 4000) => {
  const id = ++toastId;
  const newToast = { id, type, text, duration };
  listeners.forEach((listener) => listener(newToast));
  return id;
};

const addConfirm = (text, onConfirm, onCancel) => {
  const id = ++toastId;
  const confirmation = { id, text, onConfirm, onCancel };
  confirmListeners.forEach((listener) => listener(confirmation));
  return id;
};

export const message = {
  success: (text, duration) => addToast('success', text, duration),
  error: (text, duration) => addToast('error', text, duration),
  warning: (text, duration) => addToast('warning', text, duration),
  confirm: (text, onConfirm, onCancel) => addConfirm(text, onConfirm, onCancel),
  subscribe: (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  subscribeConfirm: (listener) => {
    confirmListeners.add(listener);
    return () => confirmListeners.delete(listener);
  },
};

export default message;
