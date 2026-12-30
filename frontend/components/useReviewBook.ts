"use client";

import { useEffect, useState } from "react";
import { userStorageKey } from "@/lib/api";
import { DEMO_MODE } from "@/lib/demo";
import { reviewDate, type ReviewCard } from "@/lib/spaced-review";
import { useToast } from "@/components/Toast";

export function reviewStoragePrefix() {
  if (DEMO_MODE) return "offerbuddy:review:v1:demo:";
  const key = userStorageKey("offerbuddy:review:v1");
  return key.endsWith(":anonymous") ? null : key + ":";
}

function readCards(prefix: string) {
  const cards: ReviewCard[] = [];
  for (const key of Object.keys(localStorage)) {
    if (!key.startsWith(prefix)) continue;
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    const card: ReviewCard = JSON.parse(raw);
    if (
      prefix + card.id !== key || !/^\d+:\d+$/.test(card.id) ||
      card.id.split(":")[0] !== card.sessionId || !/^\d{4}-\d{2}-\d{2}$/.test(card.due) ||
      !Number.isInteger(card.streak) || card.streak < 0 ||
      [card.topic, card.question, card.feedback, card.reference_answer].some(value => typeof value !== "string")
    ) throw new Error("Invalid review card");
    cards.push(card);
  }
  return cards.sort((a, b) => a.due.localeCompare(b.due));
}

export function useReviewBook() {
  const toast = useToast();
  const [book, setBook] = useState<{ prefix: string; cards: ReviewCard[] } | null>(null);
  const [error, setError] = useState("");
  const [today, setToday] = useState("");

  function refresh() {
    const prefix = reviewStoragePrefix();
    setToday(reviewDate(new Date()));
    try {
      if (!prefix) throw new Error("Missing account");
      setBook({ prefix, cards: readCards(prefix) });
      setError("");
    } catch {
      setBook(null);
      setError(DEMO_MODE ? "Unable to load saved questions. Check your browser storage settings." : "无法读取错题本，请检查登录状态和浏览器存储权限。");
    }
  }

  useEffect(() => {
    refresh();
    const onStorage = (event: StorageEvent) => {
      if (!event.key || event.key === "token" || event.key.startsWith("offerbuddy:review:")) refresh();
    };
    const timer = window.setInterval(() => setToday(reviewDate(new Date())), 30000);
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);

  // Separate keys let two tabs save different questions without replacing the whole book.
  function change(card: ReviewCard, action: "add" | "remove" | "review") {
    if (!book || book.prefix !== reviewStoragePrefix()) {
      refresh();
      return false;
    }
    const key = book.prefix + card.id;
    try {
      const current = localStorage.getItem(key);
      const previous = book.cards.find(item => item.id === card.id);
      if ((action === "add") === !!previous || current !== (previous ? JSON.stringify(previous) : null)) {
        refresh();
        toast.info(DEMO_MODE ? "This question changed in another tab. Check the latest version." : "错题已在其他页面更新，请重新查看。");
        return false;
      }
      if (action === "remove") localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(card));
      refresh();
      return true;
    } catch {
      toast.err(DEMO_MODE ? "Could not save. Check your browser storage settings." : "保存失败，请检查浏览器存储空间和权限。");
      return false;
    }
  }

  return { prefix: book?.prefix, cards: book?.cards, error, today, change };
}
