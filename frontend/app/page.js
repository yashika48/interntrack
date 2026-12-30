import Hero from "@/components/Hero";
import Card from "@/components/Card";

export default function HomePage() {
  return (
    <>
      <Hero
        headline="Track your internship reports"
        subheadline="Submit weekly reports and know when your mentor has seen them."
        ctaText="Get Started"
        ctaHref="/login"
        image="/hero.svg"
      />
      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <Card
          title="Weekly Reports"
          description="Submit your report and track its status."
          image="/reports.svg"
          actionText="Open dashboard"
          actionHref="/dashboard"
        />
        <Card
          title="Mentor Review"
          description="See comments and approval from your mentor."
          image="/review.svg"
          actionText="Learn more"
          actionHref="/about"
        />
      </section>
    </>
  );
}
