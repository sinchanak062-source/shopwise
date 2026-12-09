export default function StarRating({ rating = 0 }) {
  const full = Math.round(rating);
  return (
    <span className="stars" aria-label={`Rated ${rating.toFixed(1)} out of 5`}>
      {'★'.repeat(full)}
      <span className="stars-empty">{'★'.repeat(5 - full)}</span>
      <span className="stars-num">{rating.toFixed(1)}</span>
    </span>
  );
}
