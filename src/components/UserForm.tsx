"use client";

import React, { useState, useEffect } from "react";
import type { User } from "@/types";

type Props = {
  onCancel?: () => void;
  onSave: (payload: {
    id?: string;
    name: string;
    email: string;
    role?: string;
  }) => void;
  initial?: User | null;
};

export default function UserForm({ onCancel, onSave, initial }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    if (initial) {
      setName(initial.name);
      setEmail(initial.email);
      setRole(initial.role ?? "");
    } else {
      setName("");
      setEmail("");
      setRole("");
    }
  }, [initial]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onSave({
      id: initial?.id,
      name: name.trim(),
      email: email.trim(),
      role: role.trim() || undefined,
    });
  };

  return (
    <form onSubmit={submit} className="w-full max-w-md space-y-3">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium">Role (optional)</label>
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="mt-1 w-full rounded border px-3 py-2"
        />
      </div>
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700"
        >
          Save
        </button>
        <button
          type="button"
          className="rounded bg-gray-200 px-4 py-2"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
