export type CustomerReview = { author: string; rating: number; excerpt: string; month: string; sourceUrl: string };
export type ReviewSummary = { rating: number; totalReviews: number; sourceUrl: string; checkedAt: string; entries: readonly CustomerReview[] };

/** Verified Google profile snapshot. Quotes are short, attributed excerpts. */
export const customerReviews = {
  "rating": 4.8,
  "totalReviews": 49,
  "sourceUrl": "https://www.google.com/maps?cid=17815881795999815492",
  "checkedAt": "2026-12-06",
  "entries": [
    {
      "author": "Keira B",
      "rating": 5,
      "excerpt": "Khan was fast, friendly, and reasonably priced. He was very professional, and went over and above.",
      "month": "2022-09",
      "sourceUrl": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChdDSUhNMG9nS0VJQ0FnSUNlaXEyUndBRRAB!2m1!1s0x0:0xf73eba19d2ead744!3m1!1s2@1:CIHM0ogKEICAgICeiq2RwAE%7C%7C?hl=en"
    },
    {
      "author": "Joseph Mestrovic",
      "rating": 5,
      "excerpt": "I am giving them another 5 stars for the quick, friendly, professional, timely and reasonably priced service.",
      "month": "2022-02",
      "sourceUrl": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChdDSUhNMG9nS0VJQ0FnSUNXbnNpeTZBRRAB!2m1!1s0x0:0xf73eba19d2ead744!3m1!1s2@1:CIHM0ogKEICAgICWnsiy6AE%7C%7C?hl=en"
    },
    {
      "author": "L VC",
      "rating": 5,
      "excerpt": "Fast, friendly, excellent customer service. 5 stars all the way. I wouldn't use another service.",
      "month": "2023-02",
      "sourceUrl": "https://www.google.com/maps/reviews/data=!4m8!14m7!1m6!2m5!1sChZDSUhNMG9nS0VJQ0FnSUNoaXBQWkxREAE!2m1!1s0x0:0xf73eba19d2ead744!3m1!1s2@1:CIHM0ogKEICAgIChipPZLQ%7C%7C?hl=en"
    }
  ]
} as const satisfies ReviewSummary;
