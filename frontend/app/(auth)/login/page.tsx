"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import AuthModal from "@/components/AuthModal";
import { getToken } from "@/lib/api";

function LoginBody() {
  const router = useRouter();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (getToken()) router.replace("/dashboard");
  }, [router]);

  return (
    <AuthModal
      open={open}
      mode="login"
      onClose={() => {
        setOpen(false);
        router.push("/");
      }}
    />
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginBody />
    </Suspense>
  );
}
