"use client";

import React, { useEffect, useState } from "react";
import type { User } from "@/types";
import DataTable from "./DataTable";
import UserForm from "./UserForm";
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
  getColumns,
} from "@/lib/localUsers";

export default function DataTablePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [columns, setColumns] = useState<(keyof User)[]>([]);

  async function fetchUsers() {
    setLoading(true);
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUsers();
    fetchCols();
  }, []);

  async function fetchCols() {
    try {
      const c = await getColumns();
      setColumns(c as (keyof User)[]);
    } catch (err) {
      console.error(err);
    }
  }

  const onCreate = () => {
    setEditing(null);
    setShowForm(true);
  };

 

  const onEdit = (u: User) => {
    setEditing(u);
    setShowForm(true);
  };

  const onDelete = async (id: string) => {
    if (!confirm("Delete this user?")) return;
    await deleteUser(id);
    await fetchUsers();
  };

  const onSave = async (payload: {
    id?: string;
    name: string;
    email: string;
    role?: string;
  }) => {
    if (payload.id) {
      await updateUser(payload.id, payload);
    } else {
      await createUser({
        name: payload.name,
        email: payload.email,
        role: payload.role ?? "user",
      });
    }
    setShowForm(false);
    setEditing(null);
    await fetchUsers();
  };

  return (
    <div className="mx-auto w-full max-w-3xl py-20 px-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Users</h2>
        <div className="flex gap-2">
          <button
            onClick={onCreate}
            className="rounded bg-indigo-600 px-4 py-2 hover:bg-indigo-700"
          >
            New User
          </button>
         
        </div>
      </div>

      <p className="mt-2 text-sm text-gray-500">
        Data is persisted in <code>localStorage</code> (key:{" "}
        <code>dt-users-v1</code>).
      </p>

      <div className="mt-6">
        {loading ? (
          <p>Loading...</p>
        ) : (
          <DataTable
            users={users}
            columns={columns}
            onEdit={onEdit}
            onDelete={onDelete}
            onInlineUpdate={async (id, key, value) => {
              await updateUser(id, { [key]: value });
              await fetchUsers();
            }}
          />
        )}
      </div>

      {showForm && (
        <div className="mt-6 rounded border p-6 shadow">
          <h3 className="mb-3 text-sm font-medium">
            {editing ? "Edit User" : "Create User"}
          </h3>
          <UserForm
            initial={editing ?? null}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
            onSave={onSave}
          />
        </div>
      )}
    </div>
  );
}
