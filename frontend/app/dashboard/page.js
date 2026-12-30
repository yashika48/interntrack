import Card from "@/components/Card";

export default function DashboardPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-4 text-gray-600">
        Your report status will appear here. The numbers below are sample data.
      </p>
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <Card title="Submitted" description="3 reports" />
        <Card title="Pending" description="1 report" />
        <Card title="Next deadline" description="Sunday, 11:59 PM" />
      </section>
    </>
  );
}
