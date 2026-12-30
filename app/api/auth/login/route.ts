import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

interface StoredUser {
  id: string;
  name: string;
  email: string;
  salt: string;
  hash: string;
  createdAt: string;
}

const USERS_FILE = path.join(process.cwd(), "data", "auth-users.json");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readUsers(): StoredUser[] {
  try {
    if (!fs.existsSync(USERS_FILE)) return [];
    const parsed = JSON.parse(fs.readFileSync(USERS_FILE, "utf8"));
    return Array.isArray(parsed) ? (parsed as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function hashPassword(password: string, salt: string): string {
  return crypto.pbkdf2Sync(password, salt, 100000, 64, "sha512").toString("hex");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { email?: string; password?: string };
    const email = (body.email ?? "").trim().toLowerCase();
    const password = body.password ?? "";

    if (!EMAIL_RE.test(email) || password.length < 6) {
      return NextResponse.json(
        { error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    const users = readUsers();
    const found = users.find((u) => u.email === email);

    if (!found) {
      return NextResponse.json(
        { error: "No account found with that email. Try creating one first." },
        { status: 401 }
      );
    }

    const attempted = hashPassword(password, found.salt);
    const valid = crypto.timingSafeEqual(
      Buffer.from(attempted, "hex"),
      Buffer.from(found.hash, "hex")
    );

    if (!valid) {
      return NextResponse.json(
        { error: "Incorrect password. Please try again." },
        { status: 401 }
      );
    }

    return NextResponse.json({
      user: {
        id: found.id,
        name: found.name,
        email: found.email,
        createdAt: found.createdAt,
        tier: "Private Client",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to sign in right now." },
      { status: 500 }
    );
  }
}
