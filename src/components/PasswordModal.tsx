import { useEffect, useRef, useState } from 'react';
import { findBundleByPassword, type PersonBundle } from '../data/christmasContent';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onMatch: (bundle: PersonBundle) => void;
}

export function PasswordModal({ isOpen, onClose, onMatch }: PasswordModalProps) {
  const [value, setValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setValue('');
    setShowPassword(false);
    setError(false);

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matched = findBundleByPassword(value);

    if (matched) {
      setError(false);
      onMatch(matched);
      return;
    }

    setError(true);
    setShakeKey((k) => k + 1);
    inputRef.current?.select();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Senha"
    >
      <button
        type="button"
        aria-label="Fechar"
        onClick={onClose}
        className="absolute inset-0 bg-[#2C241F]/38 backdrop-blur-[3px] cursor-default transition-opacity"
      />

      <form
        onSubmit={handleSubmit}
        className="animate-letter-unfold letter-paper relative z-10 w-full max-w-sm rounded-[4px] p-7 sm:p-8 flex flex-col items-center gap-5"
      >
        <div key={shakeKey} className={`w-full ${error ? 'animate-shake' : ''}`}>
          <label htmlFor="gift-password-input" className="sr-only">
            Digite sua senha
          </label>
          <div className="relative flex items-center">
            <input
              ref={inputRef}
              id="gift-password-input"
              type={showPassword ? 'text' : 'password'}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(false);
              }}
              autoComplete="off"
              placeholder="Digite sua senha"
              className={`w-full bg-[#FCF9F2]/90 border-b-[1.5px] px-3 py-2.5 pr-11 font-[family-name:var(--font-display)] text-[21px] text-center text-[#322A25] placeholder:text-[#6E6055]/60 placeholder:italic focus:outline-none transition-colors ${
                error
                  ? 'border-[#89212B] focus:border-[#89212B]'
                  : 'border-[#6E6055]/35 focus:border-[#2D4A36]'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              className="absolute right-0 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6E6055] hover:text-[#2D4A36] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A36]/40"
            >
              {showPassword ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
                  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
                  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
                  <path d="m2 2 20 20" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="px-7 py-2.5 text-[14.5px] font-[family-name:var(--font-display)] font-semibold tracking-wide bg-[#2D4A36] text-[#FCF9F2] rounded-[2px] hover:bg-[#223929] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2D4A36]/50"
        >
          Ver meus presentes
        </button>
      </form>
    </div>
  );
}
