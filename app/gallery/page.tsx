import { requireAuth } from "@/lib/auth";
import { createClient } from "@/lib/supabase-server";
import PhotoGrid from "@/components/photo-grid";

export default async function GalleryPage() {
  await requireAuth();
  const supabase = await createClient();

  const { data: photos } = await supabase
    .from("photos")
    .select("id, title, caption, path, created_at")
    .order("created_at", { ascending: false });

  const photosWithUrls = await Promise.all(
    (photos ?? []).map(async (photo) => {
      const { data } = await supabase.storage.from("photos").createSignedUrl(photo.path, 60 * 60);
      return {
        ...photo,
        url: data?.signedUrl ?? "",
      };
    })
  );

  return (
    <section className="page-hero">
      <div className="gallery-header">
        <div>
          <h1 className="section-title">Gallery</h1>
          <p className="section-text">A soft little collection of memories made together.</p>
        </div>
      </div>

      <PhotoGrid photos={photosWithUrls} />

      <div className="memory-note">
        Some memories are ordinary in the moment and priceless later.
      </div>
    </section>
  );
}
