"use client";

import { useState } from "react";
import type { Review } from "@/lib/reviews";

const SECONDS_PER_REVIEW = 7;

export default function ReviewsCarousel({
  reviews,
  allReviewsUrl,
}: {
  reviews: Review[];
  allReviewsUrl: string;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <div>
      <div className="reviews-viewport">
        <div
          className="reviews-track flex w-max py-1"
          style={{
            animationDuration: `${reviews.length * SECONDS_PER_REVIEW}s`,
            animationPlayState: paused ? "paused" : undefined,
          }}
        >
          {/* The list is rendered twice so the loop has no visible seam. */}
          {[false, true].map((isCopy) => (
            <ul key={String(isCopy)} aria-hidden={isCopy} className={`flex ${isCopy ? "reviews-copy" : ""}`}>
              {reviews.map((review, i) => (
                <li key={i} className="mr-4 w-80 max-w-[85vw] shrink-0">
                  <figure className="flex h-full flex-col rounded-lg border border-ink/10 bg-white px-4 py-3 shadow-sm">
                    <figcaption className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm font-bold">{review.name}</span>
                      <span
                        className="shrink-0 text-sm text-rose"
                        aria-label={`${review.rating} out of 5 stars`}
                        role="img"
                      >
                        {"★".repeat(Math.round(review.rating))}
                      </span>
                    </figcaption>
                    <blockquote className="mt-1 line-clamp-2 text-sm text-ink/80">{review.comment}</blockquote>
                    <p className="mt-auto pt-1 text-xs text-ink/50">
                      {review.source} · {review.date}
                    </p>
                  </figure>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-6 text-xs font-bold uppercase tracking-wide">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="reviews-pause cursor-pointer text-ink/60 hover:text-ink"
        >
          {paused ? "▶ Play" : "❚❚ Pause"}
        </button>
        <a href={allReviewsUrl} target="_blank" rel="noopener noreferrer" className="text-rose hover:text-rose-dark">
          Read all reviews →
        </a>
      </div>
    </div>
  );
}
