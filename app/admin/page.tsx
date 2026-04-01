import { requireAdmin } from "@/lib/auth";
import UploadForm from "@/components/upload-form";

export default async function AdminPage() {
  await requireAdmin();

  return (
    <section className="page-hero">
      <div className="upload-shell">
        <div className="upload-top">
          <div className="auth-note">Admin upload space</div>
          <h1 className="section-title" style={{ marginTop: 16 }}>Add a new memory</h1>
          <p className="section-text">Upload a photo, give it a title, and keep the moment safe in your private gallery.</p>
        </div>
        <UploadForm />
      </div>
    </section>
  );
}
