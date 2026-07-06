import React, { useState, useEffect } from 'react';
import { message } from '../utils/message';

export function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  const [confirmModal, setConfirmModal] = useState(null);

  useEffect(() => {
    const unsubscribeToasts = message.subscribe((newToast) => {
      setToasts((prevToasts) => [...prevToasts, newToast]);
    });
    const unsubscribeConfirm = message.subscribeConfirm((confirmRequest) => {
      setConfirmModal(confirmRequest);
    });

    return () => {
      unsubscribeToasts();
      unsubscribeConfirm();
    };
  }, []);

  const removeToast = (id) => {
    setToasts((prevToasts) => prevToasts.filter((t) => t.id !== id));
  };

  const handleConfirm = () => {
    if (confirmModal?.onConfirm) {
      confirmModal.onConfirm();
    }
    setConfirmModal(null);
  };

  const handleCancel = () => {
    if (confirmModal?.onCancel) {
      confirmModal.onCancel();
    }
    setConfirmModal(null);
  };

  return (
    <>
      <div className="fixed top-5 right-5 z-[9999] flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 md:px-0">
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>

      {confirmModal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#07080a]/80 px-4 backdrop-blur-md">
          <div className="w-full max-w-sm rounded-2xl border border-amber-500/30 bg-[#1b1d0e]/95 p-6 shadow-2xl">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-2xl text-amber-400">warning</span>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-stone-100">Xác nhận</h3>
                <p className="mt-2 text-sm leading-6 text-stone-300">{confirmModal.text}</p>
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={handleCancel}
                className="rounded-xl border border-stone-600 px-4 py-2 text-sm font-medium text-stone-200 transition hover:border-stone-400"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
              >
                Xác nhận
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Toast({ toast, onClose }) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      const closeTimer = setTimeout(onClose, 300);
      return () => clearTimeout(closeTimer);
    }, toast.duration);

    return () => clearTimeout(timer);
  }, [toast.duration, onClose]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(onClose, 300);
  };

  const config = {
    success: {
      icon: 'check_circle',
      borderColor: 'border-emerald-500/50',
      iconColor: 'text-emerald-400',
    },
    error: {
      icon: 'error',
      borderColor: 'border-rose-500/50',
      iconColor: 'text-rose-400',
    },
    warning: {
      icon: 'warning',
      borderColor: 'border-amber-500/50',
      iconColor: 'text-amber-400',
    },
  }[toast.type] || {
    icon: 'info',
    borderColor: 'border-stone-500/50',
    iconColor: 'text-stone-400',
  };

  return (
    <div
      className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border bg-[#1b1d0e]/95 backdrop-blur-md shadow-2xl transition-all duration-300 relative
        ${config.borderColor}
        ${isExiting ? 'opacity-0 translate-x-10 scale-95' : 'opacity-100 translate-x-0 scale-100 animate-slide-in'}
      `}
    >
      <span className={`material-symbols-outlined ${config.iconColor} text-2xl`}>
        {config.icon}
      </span>
      <div className="flex-1 text-stone-100 text-sm font-medium leading-relaxed pr-5 break-words">
        {toast.text}
      </div>
      <button
        onClick={handleClose}
        className="absolute top-3 right-3 text-stone-400 hover:text-stone-100 transition-colors cursor-pointer focus:outline-none bg-transparent border-none"
      >
        <span className="material-symbols-outlined text-lg leading-none">close</span>
      </button>
    </div>
  );
}

export default ToastContainer;
