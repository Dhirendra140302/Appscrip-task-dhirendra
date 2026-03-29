import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toasts } = useApp();
  if (!toasts.length) return null;
  return (
    <div className="toast-stack" aria-live="polite" aria-atomic="false">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>
          <span className="toast-icon">
            {t.type === 'success' && '🛒'}
            {t.type === 'wish' && '♥'}
            {t.type === 'info' && '✓'}
          </span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}
