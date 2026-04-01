import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase-server";

export async function getCurrentUserProfile() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, role")
    .eq("id", user.id)
    .single();

  return { user, profile };
}

export async function requireAuth() {
  const result = await getCurrentUserProfile();
  if (!result?.user) redirect("/login");
  return result;
}

export async function requireAdmin() {
  const result = await requireAuth();
  if (result.profile?.role !== "admin") redirect("/gallery");
  return result;
}
