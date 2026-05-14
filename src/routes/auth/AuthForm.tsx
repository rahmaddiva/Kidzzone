import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { TopBar } from "@/components/layout/TopBar";
import { BigButton } from "@/components/ui/BigButton";
import { Modal } from "@/components/ui/Modal";
import { useAuthStore } from "@/store/authStore";

interface AuthFormProps {
  mode: "login" | "register";
}

export function AuthForm({ mode }: AuthFormProps) {
  const nav = useNavigate();
  const { login, register, resetPassword, loading, error, clearError, enabled } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showReset, setShowReset] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState<string | null>(null);

  const isRegister = mode === "register";
  const title = isRegister ? "Daftar Orang Tua" : "Masuk Orang Tua";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!enabled) return;
    try {
      if (isRegister) {
        await register(email, password, name);
      } else {
        await login(email, password);
      }
      nav("/orangtua");
    } catch {
      // error handled in store
    }
  }

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    try {
      await resetPassword(resetEmail);
      setResetSent(resetEmail);
      setResetEmail("");
    } catch {
      // error handled in store
    }
  }

  return (
    <div className="min-h-screen kz-grass">
      <TopBar showBack backTo="/" title={title} />

      <div className="max-w-md mx-auto px-4 sm:px-6 py-6">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white border-4 border-bark/15 rounded-3xl shadow-chunky p-6"
        >
          {!enabled ? (
            <div className="text-center">
              <div className="text-5xl">🔌</div>
              <h2 className="font-display text-xl text-bark mt-2">Firebase belum disetup</h2>
              <p className="text-stone-600 mt-1">
                Tambahkan kunci Firebase di file <code>.env.local</code> untuk mengaktifkan login.
                Sementara itu, anak tetap bisa main tanpa akun — progres tersimpan di perangkat ini.
              </p>
              <div className="mt-4">
                <BigButton variant="primary" size="md" onClick={() => nav("/profil")}>
                  Lanjut Tanpa Akun
                </BigButton>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-2xl text-bark text-center">{title}</h2>

              {isRegister && (
                <Field
                  label="Nama Lengkap (opsional)"
                  type="text"
                  value={name}
                  onChange={setName}
                  placeholder="Bapak / Ibu …"
                  autoComplete="name"
                />
              )}
              <Field
                label="Email"
                type="email"
                value={email}
                onChange={(v) => {
                  clearError();
                  setEmail(v);
                }}
                placeholder="email@contoh.com"
                autoComplete="email"
                required
              />
              <Field
                label="Password"
                type="password"
                value={password}
                onChange={(v) => {
                  clearError();
                  setPassword(v);
                }}
                placeholder="Minimal 6 karakter"
                autoComplete={isRegister ? "new-password" : "current-password"}
                required
                minLength={6}
              />

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="bg-rose-100 border-2 border-rose-300 text-rose-800 rounded-2xl px-3 py-2 text-sm font-semibold"
                  >
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              <BigButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                disabled={loading || !email || !password}
              >
                {loading ? "Memproses..." : isRegister ? "Daftar" : "Masuk"}
              </BigButton>

              <div className="flex items-center justify-between text-sm">
                <p className="text-stone-600">
                  {isRegister ? (
                    <>
                      Sudah punya akun?{" "}
                      <Link to="/orangtua/masuk" className="font-bold text-cherry underline">
                        Masuk
                      </Link>
                    </>
                  ) : (
                    <>
                      Belum punya akun?{" "}
                      <Link to="/orangtua/daftar" className="font-bold text-cherry underline">
                        Daftar
                      </Link>
                    </>
                  )}
                </p>
                {!isRegister && (
                  <button
                    type="button"
                    onClick={() => {
                      clearError();
                      setResetEmail(email);
                      setShowReset(true);
                    }}
                    className="font-bold text-stone-600 underline hover:text-cherry"
                  >
                    Lupa password?
                  </button>
                )}
              </div>

              <div className="border-t border-stone-200 pt-3 text-center">
                <Link to="/profil" className="text-sm text-stone-500 underline">
                  Lewati, lanjut tanpa akun
                </Link>
              </div>
            </form>
          )}
        </motion.div>

        <p className="text-center text-xs text-stone-500 mt-4 px-2">
          Dengan mendaftar, progres anak akan tersimpan di akun online dan bisa diakses dari
          perangkat lain.
        </p>
      </div>

      {/* Forgot password modal */}
      <Modal
        open={showReset}
        onClose={() => {
          setShowReset(false);
          setResetSent(null);
        }}
      >
        {resetSent ? (
          <>
            <div className="text-5xl">📧</div>
            <h2 className="mt-2 font-display text-2xl text-bark">Email Terkirim!</h2>
            <p className="mt-2 text-stone-600">
              Kami sudah kirim instruksi reset password ke <b>{resetSent}</b>.
              Cek inbox (atau folder spam) Anda.
            </p>
            <div className="mt-5">
              <BigButton
                variant="primary"
                size="md"
                onClick={() => {
                  setShowReset(false);
                  setResetSent(null);
                }}
              >
                Mengerti
              </BigButton>
            </div>
          </>
        ) : (
          <>
            <div className="text-5xl">🔑</div>
            <h2 className="mt-2 font-display text-2xl text-bark">Lupa Password?</h2>
            <p className="text-stone-600 mt-1">
              Masukkan email akunmu, kami akan kirim link reset password.
            </p>
            <form onSubmit={handleReset} className="mt-4 space-y-3">
              <input
                autoFocus
                type="email"
                value={resetEmail}
                onChange={(e) => {
                  clearError();
                  setResetEmail(e.target.value);
                }}
                placeholder="email@contoh.com"
                className="w-full text-center px-4 py-3 rounded-2xl border-4 border-bark/15 bg-cream font-semibold focus:outline-none focus:border-sun"
                required
              />
              {error && (
                <div className="bg-rose-100 border-2 border-rose-300 text-rose-800 rounded-2xl px-3 py-2 text-sm font-semibold">
                  {error}
                </div>
              )}
              <div className="flex gap-2 justify-center">
                <BigButton
                  type="button"
                  variant="ghost"
                  size="md"
                  onClick={() => setShowReset(false)}
                >
                  Batal
                </BigButton>
                <BigButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={loading || !resetEmail}
                >
                  {loading ? "Mengirim..." : "Kirim Link"}
                </BigButton>
              </div>
            </form>
          </>
        )}
      </Modal>
    </div>
  );
}

interface FieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  required?: boolean;
  minLength?: number;
}

function Field({
  label,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
  required,
  minLength,
}: FieldProps) {
  return (
    <label className="block">
      <span className="font-semibold text-bark">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        required={required}
        minLength={minLength}
        className="mt-1 w-full px-4 py-3 rounded-2xl border-2 border-bark/20 bg-cream font-semibold focus:outline-none focus:border-sun"
      />
    </label>
  );
}

export const Login = () => <AuthForm mode="login" />;
export const Register = () => <AuthForm mode="register" />;
