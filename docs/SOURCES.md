# Business information and assets

## Google Analytics — December 25, 2026

The owner supplied measurement ID **G-SPNPCXR2X2** and requested Google tag installation. The production root layout initializes it on all pages and loads gtag.js once after hydration. Analytics storage defaults to denied until the visitor allows analytics cookies; the footer exposes cookie settings and declining removes accessible _ga cookies. Advanced consent mode can send limited measurements without cookies while storage is denied. Advertising storage, advertising user data, personalization and Google Signals are disabled. The privacy page reflects this behavior. This is a GA4 measurement ID; Google Ads account linking and conversion configuration require account-level setup and are not inferred from the ID. QA stubs Google's loader rather than sending automated measurements.

Retrieved December 6, 2026.

## Identity and service information

- User-supplied Google share link: https://share.google/ifk5SvL2itxZdjUUJ
- Its resolved Google search is for **Winnipeg car towing service**.
- Primary business website: https://winnipegcartowingservice.weebly.com/
- Services: https://winnipegcartowingservice.weebly.com/services.html
- About: https://winnipegcartowingservice.weebly.com/about.html
- Contact: https://winnipegcartowingservice.weebly.com/contact.html
- Published phone: 204-979-4444, E.164 +12049794444.
- Older primary website hours: 6:30 AM–9:30 PM every day, superseded by the owner's explicit 24/7 confirmation below.
- Primary website location: 111 Wayfield Drive, Winnipeg, Manitoba.
- Service list: emergency towing, vehicle recovery, flatbed towing, jumpstarts/battery boosts, lockout assistance, fuel delivery, tire changes, battery service, local hauling, long-distance hauling.

Original copy has been written for this implementation. The Google rating and review count were verified from the exact business profile below. The arrival estimate was explicitly confirmed by the owner. No insurance affiliation, fleet ownership certification or legal operating model is inferred.

## Original photos (retired from the live website)

All five original images were published on the business website and used in the initial requested adaptation. The owner subsequently requested a replacement branded generated gallery. The originals remain archived locally under `docs/research/`; they are no longer used on the live pages. Their original processing was limited to orientation normalization, metadata removal and WebP encoding.

| Web asset | Published source |
| --- | --- |
| winnipeg-tow-truck.webp | https://winnipegcartowingservice.weebly.com/uploads/1/4/8/6/148641102/56219454-6733-4537-95d4-0536028525cf_orig.jpg |
| winnipeg-flatbed.webp | https://winnipegcartowingservice.weebly.com/uploads/1/4/8/6/148641102/4_orig.jpg |
| winnipeg-vehicle-transport.webp | https://winnipegcartowingservice.weebly.com/uploads/1/4/8/6/148641102/7_orig.jpg |
| winnipeg-winter-recovery.webp | https://winnipegcartowingservice.weebly.com/uploads/1/4/8/6/148641102/snow_orig.png |
| winnipeg-loading-deck.webp | https://winnipegcartowingservice.weebly.com/uploads/1/4/8/6/148641102/1_orig.jpg |

The snow photo is only 267×485 pixels, so it should not be represented as a high-resolution image. Its gallery source is retained without AI reconstruction.

## Conflicting older listings

- https://www.profilecanada.com/companydetail.cfm?company=2273578_Winnipeg_car_towing_service_Winnipeg_MB
- https://find-open.ca/winnipeg/winnipeg-car-towing-service-1668180
- https://canada247.info/explore/manitoba/winnipeg/dufferin_industrial/winnipeg-car-towing-service-204-979-4444.html

These match the phone but show 656 Dufferin Ave and/or 7 AM–9 PM. The business's website supplies the location and the owner's confirmation supplies current hours. The unrelated winnipegtowingservice.ca business has a different phone and is not the source for this project.

## Baseline reuse

Next.js/React/TypeScript stack, service SVG drawings, gallery dialog logic, phone utilities and theme behaviour derive from the user-authorized EasyTowing baseline. The branding, homepage, service catalogue and copy, information pages, contact behaviour and styling have been adapted for the new business. No source Git metadata, credentials, environment files or deployment configuration were copied.


## Owner-confirmed operating update — December 6, 2026

The owner explicitly confirmed 24/7 service and a 25-minute arrival estimate in chat. These replace the older website hours. The estimate is labelled as an estimate with timing confirmed on the call. The owner also requested the WhatsApp contact icon; it opens an editable draft to the published business number and sends nothing automatically.

## Verified Google profile and reviews — December 6, 2026

- User-supplied profile: https://www.google.com/maps/place/Winnipeg+car+towing+service/data=!4m2!3m1!1s0x52ea771c43b50389:0xf73eba19d2ead744
- Stable profile link: https://www.google.com/maps?cid=17815881795999815492
- Google place ID: ChIJiQO1Qxx36lIRRNfq0hm6Pvc
- Exact profile name and phone match this business. Its main photograph matches the black flatbed truck photograph already sourced from the business website.
- Rating snapshot: **4.8 out of 5 from 49 reviews**. This is a checked snapshot, not a live feed.
- Three five-star reviews selected: Keira B (September 2022), Joseph Mestrovic (February 2022), L VC (February 2023). Each card uses a short verbatim excerpt of fewer than 25 words, reviewer attribution, original publication month and a direct link to the original Google review. The complete public source URLs are retained in src/lib/reviews.ts.
- Reviews and ratings were read from the public place-data preload referenced by the user-supplied Google Maps profile HTML. No reviews from the EasyTowing baseline or third-party directories are represented as this business's Google reviews.

## Original brand identity — December 6, 2026

The profile's separate logo-image URL returned 404. The owner subsequently requested a new original logo. The teal/orange shield and flatbed-truck mark was drawn as native SVG for this website. It is not represented as Google's profile logo. Public assets: winnipeg-brand-mark.svg and winnipeg-logo.svg; the application favicon uses the same mark. The full wordmark has a transparent background and scales without loss of detail.

The owner then requested a more premium faded background emblem using EasyTowing's illustrated logo as a visual reference. An original teal/copper/silver truck-and-road emblem was generated with the built-in imagegen tool, preserving transparency and published in responsive WebP sizes. It is decorative brand artwork, not an actual fleet photograph, and is kept outside the service gallery. The prompt and asset details are recorded in BRAND_ART.md.

## Branded generated gallery — December 6, 2026

At the owner's request, the gallery and About/service-page photographs were replaced with six original images generated using the built-in imagegen tool. The owner refined the brief to alternate three sedans and three SUVs in silver, black, white, burgundy, sapphire blue and champagne bronze. Only tow trucks carry the shield, full name **Winnipeg Car Towing Service** and **204-979-4444**; customer Lexus, Audi, BMW and Mercedes-Benz vehicles have clean factory bodywork. The owner requested removal of generation captions from the public interface. These remain illustrative marketing scenes, with provenance retained in the repository. Final prompts and asset details are recorded in GENERATED_GALLERY.md.
