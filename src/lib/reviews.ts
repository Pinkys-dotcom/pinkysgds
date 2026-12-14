// Public feeds used by the Housecall Pro reviews widget. They are not a documented
// API, so every failure returns null and the site falls back to the widget itself.
const ORG_ID = "1814669b-abe6-4c38-96ef-76e3fc8e7621";
const BASE = "https://app.housecallpro.com";

export const REVIEWS_WIDGET_URL = `https://client.housecallpro.com/reviews/widget/${ORG_ID}`;

export type Review = {
  name: string;
  comment: string;
  rating: number;
  source: string;
  date: string;
};

export type ReviewSummary = {
  average: number;
  total: number;
  reviews: Review[];
};

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "America/Phoenix",
});

async function getJson(url: string) {
  // Re-checked at most once an hour, so new reviews appear without a redeploy.
  const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Reviews request failed: ${res.status}`);
  return res.json();
}

export async function getReviews(): Promise<ReviewSummary | null> {
  try {
    const [list, ratings] = await Promise.all([
      getJson(
        `${BASE}/alpha/organizations/${ORG_ID}/reviews/all?page=1&count=30&sort_by=created_at&sort_direction=desc`,
      ),
      getJson(`${BASE}/website_builder/api/reviews/ratings/${ORG_ID}`),
    ]);

    const overall = (ratings as { source: string; overall_rating: number; total_ratings: number }[]).find(
      (r) => r.source === "overall",
    );

    const reviews = (
      list.data as {
        customer_name: string;
        comments: string | null;
        rating: number;
        source: string;
        created_at: string;
      }[]
    )
      .filter((r) => r.comments?.trim())
      .map((r) => ({
        name: r.customer_name,
        comment: r.comments!.trim(),
        rating: Number(r.rating),
        source: r.source === "google" ? "Google review" : "Customer review",
        date: dateFormat.format(new Date(r.created_at)),
      }));

    if (!overall || reviews.length === 0) return null;

    return { average: overall.overall_rating, total: overall.total_ratings, reviews };
  } catch (error) {
    console.error(error);
    return null;
  }
}
