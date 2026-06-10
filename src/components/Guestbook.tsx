"use client";

import { useState, useSyncExternalStore } from "react";

type Entry = {
  id: number;
  name: string;
  message: string;
};

const STORAGE_KEY = "petit-zury-guestbook";
const UPDATE_EVENT = "petit-zury-guestbook-update";
const DEFAULT_ENTRIES: Entry[] = [
  { id: 1, name: "쁘띠주리", message: "여기에 첫 방명록을 남겨주세요! 🐱" },
];
const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_ENTRIES);

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(UPDATE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(UPDATE_EVENT, callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SNAPSHOT;
}

function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

export default function Guestbook() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const entries: Entry[] = JSON.parse(snapshot);

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newEntry: Entry = { id: Date.now(), name: name.trim(), message: message.trim() };
    const updated = [newEntry, ...entries];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event(UPDATE_EVENT));
    setName("");
    setMessage("");
  };

  return (
    <section id="guestbook" className="mx-auto max-w-3xl px-4 py-16">
      <h2 className="mb-8 text-center font-display text-3xl text-pink-deep sm:text-4xl">
        <span className="mr-2">📖</span>
        방명록
        <span className="ml-2">📖</span>
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 flex flex-col gap-3 rounded-3xl bg-white/80 p-6 shadow-md"
      >
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="이름 (또는 닉네임)"
          maxLength={20}
          className="rounded-full border-2 border-pink-light px-4 py-2 outline-none focus:border-pink"
        />
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="쁘띠주리에게 인사를 남겨주세요! 🐾"
          maxLength={200}
          rows={3}
          className="rounded-2xl border-2 border-green-light px-4 py-2 outline-none focus:border-green"
        />
        <button
          type="submit"
          className="btn-pop self-end rounded-full bg-pink px-6 py-2 font-display text-white shadow-md transition hover:bg-pink-deep"
        >
          남기기 💌
        </button>
      </form>

      <ul className="space-y-3">
        {entries.map((entry) => (
          <li key={entry.id} className="rounded-2xl bg-white/80 p-4 shadow-sm">
            <p className="font-display text-pink-deep">🐾 {entry.name}</p>
            <p className="mt-1 text-base">{entry.message}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
