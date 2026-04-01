import Link from "next/link";
import { createClient } from "@/lib/supabase-server";
import SignOutButton from "@/components/sign-out-button";
import { unstable_noStore as noStore } from "next/cache";

export default async function Navbar() {
  noStore();

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let role: string | null = null;
  let email: string | null = user?.email ?? null;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role, email")
      .eq("id", user.id)
      .maybeSingle();

    role = profile?.role ?? null;
    email = profile?.email ?? email;
  }

  return (
    <nav className="nav">
      <Link href="/" className="brand">
        <span className="brand-title">Private Memories</span>
        <span className="brand-subtitle">for just the two of you</span>
      </Link>

      <div className="nav-links">
        {user && (
          <div className="viewer-card">
            {email} {role ? `(${role})` : ""}
          </div>
        )}
        {!user && <Link href="/login">Login</Link>}
        {user && <Link href="/gallery">Gallery</Link>}
        {user && role === "admin" && <Link href="/admin">Admin</Link>}
        {user && <SignOutButton />}
      </div>
    </nav>
  );
}
