const Toast = ({ toast }) => {
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 right-6 rounded-3xl bg-slate-900 px-5 py-4 text-white shadow-xl">
      {toast.message}
    </div>
  );
};

export default Toast;
