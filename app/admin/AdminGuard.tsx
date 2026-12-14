"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

const ADMIN_EMAILS = new Set([
  "carlos.del.cdm31@gmail.com",
  "0310nguyenthuy1@gmail.com",
]);

export default function AdminGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      async (user) => {
        const email = user?.email?.trim().toLowerCase() || "";
        const isAdmin = Boolean(user && ADMIN_EMAILS.has(email));

        setAllowed(isAdmin);
        setChecking(false);

        if (!isAdmin) {
          if (user) {
            try {
              await signOut(auth);
            } catch (error) {
              console.error("Error al cerrar la sesión no autorizada:", error);
            }
          }
          router.replace("/admin/login");
        }
      },
      (error) => {
        console.error("Error al comprobar la autenticación:", error);
        setAllowed(false);
        setChecking(false);
        router.replace("/admin/login");
      }
    );

    return () => unsubscribe();
  }, [router]);

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        Comprobando acceso...
      </main>
    );
  }

  if (!allowed) return null;

  return <>{children}</>;
}
