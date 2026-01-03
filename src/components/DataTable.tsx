"use client";

import React, { useState } from "react";
import type { User } from "@/types";

type Props = {
  users: User[];
  columns: (keyof User)[];
  onEdit: (u: User) => void;
  onDelete: (id: string) => void;
  onInlineUpdate: (
    id: string,
    key: string,
    value: string
  ) => void | Promise<void>;
};

function pretty(k: string) {
  return k.replace(/_/g, " ").replace(/(^|\s)\w/g, (c) => c.toUpperCase());
}

export default function DataTable({
  users,
  columns,
  onEdit,
  onDelete,
  onInlineUpdate,
}: Props) {
  const [editingCell, setEditingCell] = useState<{
    id: string;
    key: string;
  } | null>(null);
  const [temp, setTemp] = useState("");

  const startEdit = (id: string, key: string, initial: string) => {
    setEditingCell({ id, key });
    setTemp(initial ?? "");
  };

  const commitEdit = async () => {
    if (!editingCell) return;
    await onInlineUpdate(editingCell.id, editingCell.key, temp);
    setEditingCell(null);
    setTemp("");
  };

  const abortEdit = () => {
    setEditingCell(null);
    setTemp("");
  };

  return (
    <div className="w-full overflow-auto">
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="text-left">
            {columns.map((c) => (
              <th key={c} className="px-4 py-2">
                {pretty(c)}
              </th>
            ))}
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t">
              {columns.map((c) => {
                const val = u[c] ?? ""; // No error now
                const isEditing =
                  editingCell &&
                  editingCell.id === u.id &&
                  editingCell.key === c;
                return (
                  <td
                    key={c}
                    className="px-4 py-3 whitespace-pre-wrap max-w-[220px]"
                    onClick={() => startEdit(u.id, c, String(val))}
                  >
                    {isEditing ? (
                      <input
                        value={temp}
                        onChange={(e) => setTemp(e.target.value)}
                        onBlur={commitEdit}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") commitEdit();
                          if (e.key === "Escape") abortEdit();
                        }}
                        autoFocus
                        className="w-full rounded border px-2 py-1"
                      />
                    ) : (
                      <span>{String(val) || "-"}</span>
                    )}
                  </td>
                );
              })}

              <td className="px-4 py-3">
                <div className="flex gap-2">
                  <button
                    className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                    onClick={() => onEdit(u)}
                  >
                    Edit
                  </button>
                  <button
                    className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                    onClick={() => onDelete(u.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {users.length === 0 && (
        <p className="mt-4 text-sm text-gray-500">No records</p>
      )}
    </div>
  );
}
