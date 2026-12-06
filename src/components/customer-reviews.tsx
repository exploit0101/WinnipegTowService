import { Star } from 'lucide-react';
import { customerReviews } from '@/lib/reviews';

export function ReviewRating({ compact = false }: { compact?: boolean }) {
  return <a className={compact ? 'hero-rating' : 'review-summary'} href={compact ? '#reviews' : customerReviews.sourceUrl} {...(!compact ? { target: '_blank', rel: 'noopener noreferrer' } : {})} aria-label={`${customerReviews.rating} out of 5 from ${customerReviews.totalReviews} Google reviews`}>
    <Star size={compact ? 16 : 21} fill="currentColor" aria-hidden="true" />
    <strong>{customerReviews.rating.toFixed(1)}<small>/5</small></strong>
    <span>{customerReviews.totalReviews} Google reviews</span>
  </a>;
}

export function CustomerReviews() {
  return <section id="reviews" className="reviews-section" aria-labelledby="reviews-heading"><div className="container">
    <div className="section-heading"><h2 id="reviews-heading">What our customers say<span className="heading-dot">.</span></h2><ReviewRating /></div>
    <div className="review-grid">{customerReviews.entries.map(review => <figure className="review-card" key={review.sourceUrl}>
      <figcaption><span className="review-avatar" aria-hidden="true">{review.author.split(/\s+/).map(part => part[0]).slice(0, 2).join('')}</span><span><strong>{review.author}</strong><time dateTime={review.month}>{new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${review.month}-01T12:00:00Z`))}</time></span><span className="review-platform">Google</span></figcaption>
      <div className="review-stars" role="img" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, i) => <Star key={i} size={17} fill="currentColor" aria-hidden="true" />)}</div>
      <blockquote><p>{review.excerpt}</p></blockquote>
      <a className="review-source-link" href={review.sourceUrl} target="_blank" rel="noopener noreferrer">Read full review on Google</a>
    </figure>)}</div>
    <p className="review-note">Selected excerpts from Google reviews.</p>
  </div></section>;
}
