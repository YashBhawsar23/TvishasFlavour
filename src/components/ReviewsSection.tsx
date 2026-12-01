import { Quote } from "lucide-react";
import { customerReviews } from "@/data/bakery";

export function ReviewsSection() {
  const hasPlaceholders = customerReviews.some((review) => review.isPlaceholder);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#8D584F] uppercase">
            KIND WORDS
          </p>
          <h2
            id="reviews-heading"
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#3B2318] sm:text-4xl"
          >
            Moments Shared by Our Customers
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#694C3D]">
            Heartfelt feedback from customers who celebrated their special
            moments with Tvisha&apos;s Flavour.
          </p>
        </div>

        {hasPlaceholders && (
          <p className="rounded-2xl border border-[#E7DBD0] bg-[#FFFDF9] px-4 py-2 text-xs text-[#7A5C4B]">
            Placeholder templates—replace with verified reviews in{" "}
            <code className="font-mono text-[11px]">src/data/bakery.ts</code>.
          </p>
        )}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {customerReviews.map((review) => (
          <figure
            key={review.id}
            className="flex flex-col justify-between rounded-3xl border border-[#E7DBD0] bg-[#FFFDF9] p-6 shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F7EAE8] text-[#8D584F]">
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </span>
                {review.isPlaceholder && (
                  <span className="rounded-full border border-[#E7DBD0] bg-[#FAF6F0] px-2.5 py-0.5 text-[10px] font-medium text-[#806354]">
                    Sample Placeholder
                  </span>
                )}
              </div>

              <blockquote className="mt-4 text-sm leading-relaxed text-[#5C4033]">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
            </div>

            <figcaption className="mt-6 border-t border-[#EFE5DA] pt-4">
              <p className="font-serif text-lg font-semibold text-[#3B2318]">
                {review.authorLabel}
              </p>
              <p className="text-xs text-[#806354]">{review.occasionLabel}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
