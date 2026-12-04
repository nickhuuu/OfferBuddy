"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import AuthModal from "@/components/AuthModal";
import { getToken } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (getToken()) router.replace("/dashboard");
  }, [router]);

  return (
    <AuthModal
      open={open}
      mode="register"
      onClose={() => {
        setOpen(false);
        router.push("/");
      }}
    />
  );
}
