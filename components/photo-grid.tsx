export default function PhotoGrid({
  photos,
}: {
  photos: Array<{
    id: string;
    title: string | null;
    caption: string | null;
    created_at: string;
    url: string;
  }>;
}) {
  if (!photos.length) {
    return <div className="empty-state">No photos uploaded yet.</div>;
  }

  return (
    <div className="gallery-grid">
      {photos.map((photo, index) => (
        <div className="photo-card" key={photo.id}>
          <div className="photo-frame">
            <img src={photo.url} alt={photo.title ?? "Private photo"} />
            <div className="photo-badge">Memory {index + 1}</div>
          </div>
          <div className="photo-content">
            <h3 className="photo-title">{photo.title || "Untitled"}</h3>
            <p className="photo-caption">{photo.caption || "No caption"}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
