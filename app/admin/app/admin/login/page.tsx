
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useLanguage } from "../../context/LanguageContext";

export default function AdminLogin() {
  const router = useRouter();
  const { language } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const words = {
    es: {
      title: "Acceso privado",
      subtitle: "Carlos & Miu Love",
      email: "Correo electrónico",
      password: "Contraseña",
      enter: "Entrar",
      forgot: "¿Olvidaste tu contraseña?",
      error: "No se pudo iniciar sesión. Comprueba tus datos.",
      sent: "Si el correo está registrado, recibirás instrucciones.",
    },
    en: {
      title: "Private access",
      subtitle: "Carlos & Miu Love",
      email: "Email address",
      password: "Password",
      enter: "Sign in",
      forgot: "Forgot your password?",
      error: "Unable to sign in. Check your details.",
      sent: "If the email is registered, instructions will be sent.",
    },
    vi: {
      title: "Đăng nhập riêng tư",
      subtitle: "Carlos & Miu Love",
      email: "Địa chỉ email",
      password: "Mật khẩu",
      enter: "Đăng nhập",
      forgot: "Quên mật khẩu?",
      error: "Không thể đăng nhập. Hãy kiểm tra thông tin.",
      sent: "Nếu email đã đăng ký, hướng dẫn sẽ được gửi đến bạn.",
    },
  };

  const t = words[language];

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      router.replace("/admin");
    } catch {
      setMessage(t.error);
    } finally {
      setLoading(false);
    }
  }

  async function handleReset() {
    if (!email.trim()) {
      setMessage(t.error);
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setMessage(t.sent);
    } catch {
      setMessage(t.sent);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-pink-100 via-white to-rose-100 p-5">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md rounded-3xl border border-white bg-white/90 p-8 shadow-2xl"
      >
        <div className="mb-8 text-center">
          <div className="text-5xl">❤️</div>
          <h1 className="mt-4 text-3xl font-bold text-pink-600">
            {t.title}
          </h1>
          <p className="mt-2 text-gray-500">{t.subtitle}</p>
        </div>

        <label className="mb-2 block text-sm font-semibold text-gray-700">
          {t.email}
        </label>
        <input
          type="email"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-5 w-full rounded-xl border border-gray-200 p-4 text-gray-900 outline-pink-500"
        />

        <label className="mb-2 block text-sm font-semibold text-gray-700">
          {t.password}
        </label>
        <input
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-xl border border-gray-200 p-4 text-gray-900 outline-pink-500"
        />

        {message && (
          <p role="status" className="mt-4 text-sm text-pink-700">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-pink-600 p-4 font-bold text-white hover:bg-pink-700 disabled:opacity-60"
        >
          {loading ? "..." : t.enter}
        </button>

        <button
          type="button"
          onClick={handleReset}
          className="mt-5 w-full text-sm font-medium text-pink-600"
        >
          {t.forgot}
        </button>
      </form>
    </main>
  );
}
