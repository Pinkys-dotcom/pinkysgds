import ReviewsCarousel from "@/components/ReviewsCarousel";
import ReviewsWidget from "@/components/ReviewsWidget";
import { getReviews, REVIEWS_WIDGET_URL } from "@/lib/reviews";

export default async function ReviewsSection() {
  const summary = await getReviews();

  return (
    <section className="py-6">
      <div className="mb-3 flex flex-wrap items-baseline justify-center gap-x-4 px-4 text-center">
        <h2 className="text-lg font-extrabold uppercase sm:text-xl">
          What Our <span className="text-rose">Customers Say</span>
        </h2>
        {summary && (
          <p className="text-sm text-ink/70">
            <span className="text-rose" aria-hidden="true">
              ★★★★★
            </span>{" "}
            <strong className="text-ink">{summary.average.toFixed(1)}</strong> from {summary.total} reviews
          </p>
        )}
      </div>
      {summary ? (
        <ReviewsCarousel reviews={summary.reviews} allReviewsUrl={REVIEWS_WIDGET_URL} />
      ) : (
        <div className="px-4">
          <ReviewsWidget />
        </div>
      )}
    </section>
  );
}
