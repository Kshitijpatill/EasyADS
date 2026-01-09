export default function AdPreview({ ad }) {
  return (
    <div className="card">
      <img src={ad.image_url} alt="Ad" className="ad-image" />
      <h4>Caption</h4>
      <p>{ad.caption}</p>
      <p className="hashtags">{ad.hashtags.join(" ")}</p>
    </div>
  );
}
