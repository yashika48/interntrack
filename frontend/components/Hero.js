import Image from "next/image";
import Link from "next/link";

export default function Hero({ headline, subheadline, ctaText, ctaHref, image }) {
  return (
    <section className="grid items-center gap-8 md:grid-cols-2">
      <div>
        <h1 className="text-3xl font-bold md:text-5xl">{headline}</h1>
        <p className="mt-4 text-lg text-gray-600">{subheadline}</p>
        <Link
          href={ctaHref}
          className="mt-6 inline-block rounded-lg bg-indigo-700 px-6 py-3 font-semibold text-white hover:bg-indigo-800"
        >
          {ctaText}
        </Link>
      </div>
      {image && (
        <Image src={image} alt="" width={560} height={300} className="h-auto w-full rounded-xl" />
      )}
    </section>
  );
}
