import Link from "next/link";

type Review = {
  name: string;
  place: string;
  service: string;
  date: string;
  rating: number;
  quote: string;
};

const reviews: Review[] = [
  {
    name: "Sarah M.",
    place: "Perth, WA",
    service: "End of Lease Cleaning",
    date: "October 2026",
    rating: 5,
    quote:
      "ShineX did an amazing job on our end of lease clean. The team was professional, friendly and spotless in every corner. We got our full bond back with zero issues from the agent.",
  },
  {
    name: "David K.",
    place: "Subiaco, WA",
    service: "Office Cleaning",
    date: "September 2026",
    rating: 5,
    quote:
      "Excellent service! Our office has never looked better. They work after hours, never miss a detail and our staff notice the difference every single morning.",
  },
  {
    name: "Emma T.",
    place: "Joondalup, WA",
    service: "Regular Home Cleaning",
    date: "September 2026",
    rating: 5,
    quote:
      "Highly recommended for reliable and quality cleaning. Same friendly cleaner every fortnight, always on time, and the house smells fresh for days.",
  },
  {
    name: "James R.",
    place: "Fremantle, WA",
    service: "Deep Cleaning",
    date: "August 2026",
    rating: 5,
    quote:
      "I booked a deep clean before hosting family and was blown away. Oven, grout, windows — everything sparkled. Fair price and no hidden extras.",
  },
  {
    name: "Priya N.",
    place: "Scarborough, WA",
    service: "Carpet & Upholstery",
    date: "August 2026",
    rating: 5,
    quote:
      "Stains I thought were permanent are gone. The carpets dried quickly and look brand new. Booking was easy and the team was very respectful of our home.",
  },
  {
    name: "Michael B.",
    place: "Rockingham, WA",
    service: "Move-In Cleaning",
    date: "July 2026",
    rating: 4,
    quote:
      "Great move-in clean for our new place. Communication was clear from quote to finish, and they fixed one small missed spot the same day without fuss.",
  },
];

function Rating({ value }: { value: number }) {
  return (
    <span className="ts-stars" role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className={index < value ? "is-filled" : ""}>
          ★
        </span>
      ))}
    </span>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      className="testimonials-section section-wrap ts-section"
      data-scroll-reveal
      aria-labelledby="testimonials-heading"
    >
      <header className="ts-heading">
        <p className="ts-kicker">Customer feedback</p>
        <h2 id="testimonials-heading">What Perth customers say</h2>
        <p>
          A few words from customers who have booked ShineX for their homes and
          workplaces.
        </p>
      </header>

      <div className="ts-grid">
        {reviews.map((review) => (
          <article className="ts-card" key={review.name}>
            <div className="ts-card-meta">
              <Rating value={review.rating} />
              <span>{review.date}</span>
            </div>

            <blockquote className="ts-quote">
              <p>{review.quote}</p>
            </blockquote>

            <footer className="ts-card-footer">
              <div className="ts-reviewer">
                <strong>{review.name}</strong>
                <span>{review.place}</span>
              </div>
              <span className="ts-service">{review.service}</span>
            </footer>
          </article>
        ))}
      </div>

      <div className="ts-footer">
        <p>Need help choosing a cleaning service?</p>
        <Link href="/contact">Talk to our team</Link>
      </div>
    </section>
  );
}
