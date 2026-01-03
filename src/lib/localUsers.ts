import { v4 as uuid } from "uuid";
import type { User } from "@/types";

const KEY_USERS = "dt-users-v1";
const KEY_COLS = "dt-cols-v1";

const seed: User[] = [
  {
    id: uuid(),
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "Admin",
  },
  { id: uuid(), name: "Bob Martin", email: "bob@example.com", role: "User" },
  { id: uuid(), name: "Carla Stein", email: "carla@example.com", role: "User" },
];

const seedCols = ["name", "email", "role"];

function readUsers(): User[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEY_USERS);
  if (!raw) {
    localStorage.setItem(KEY_USERS, JSON.stringify(seed));
    return [...seed];
  }
  try {
    const parsed = JSON.parse(raw) as User[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    localStorage.removeItem(KEY_USERS);
    localStorage.setItem(KEY_USERS, JSON.stringify(seed));
    return [...seed];
  }
}

function writeUsers(list: User[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY_USERS, JSON.stringify(list));
}

function readCols(): string[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(KEY_COLS);
  if (!raw) {
    localStorage.setItem(KEY_COLS, JSON.stringify(seedCols));
    return [...seedCols];
  }
  try {
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    localStorage.removeItem(KEY_COLS);
    localStorage.setItem(KEY_COLS, JSON.stringify(seedCols));
    return [...seedCols];
  }
}


export async function getUsers(): Promise<User[]> {
  // keep API similar to previous async usage
  return readUsers();
}

export async function getUser(id: string): Promise<User | undefined> {
  return readUsers().find((u) => u.id === id);
}

export async function createUser(data: Omit<User, "id">): Promise<User> {
  const user: User = { id: uuid(), name: data.name, email: data.email, role: data.role || "User" };
  const list = readUsers();
  const next = [user, ...list];
  writeUsers(next);
  return user;
}

export async function updateUser(
  id: string,
  data: Partial<User>
): Promise<User | null> {
  const list = readUsers();
  const idx = list.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  const updated = { ...list[idx], ...data, id };
  list[idx] = updated;
  writeUsers(list);
  return updated;
}

export async function deleteUser(id: string): Promise<boolean> {
  const list = readUsers();
  const next = list.filter((u) => u.id !== id);
  if (next.length === list.length) return false;
  writeUsers(next);
  return true;
}

export async function getColumns(): Promise<string[]> {
  return readCols();
}


