"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";

export default function UploadForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setMessage("Please choose a photo first.");
      return;
    }

    setLoading(true);
    setMessage("");

    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setMessage("You must be logged in.");
      setLoading(false);
      return;
    }

    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
    const filePath = `${user.id}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("photos")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      setMessage(uploadError.message);
      setLoading(false);
      return;
    }

    const { error: insertError } = await supabase.from("photos").insert({
      title,
      caption,
      path: filePath,
      uploaded_by: user.id,
    });

    if (insertError) {
      setMessage(insertError.message);
      setLoading(false);
      return;
    }

    setTitle("");
    setCaption("");
    setFile(null);
    setMessage("Photo uploaded successfully.");
    setLoading(false);
    router.refresh();
  }

  return (
    <form onSubmit={handleUpload}>
      <input
        className="input"
        type="text"
        placeholder="Photo title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="textarea"
        placeholder="Caption"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        rows={4}
      />

      <input
        className="file"
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        required
      />

      <button className="button" type="submit" disabled={loading}>
        {loading ? "Uploading..." : "Upload photo"}
      </button>

      {message && <p className="small" style={{ marginTop: 12 }}>{message}</p>}
    </form>
  );
}
