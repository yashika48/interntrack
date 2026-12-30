import Image from "next/image";
import Link from "next/link";

// Reusable card: every value comes in through props.
export default function Card({ title, description, image, actionText, actionHref }) {
  return (
    <article className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      {image && (
        <Image src={image} alt="" width={560} height={200} className="mb-4 h-auto w-full rounded-lg" />
      )}
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="mt-2 text-gray-600">{description}</p>
      {actionText && (
        <Link href={actionHref} className="mt-3 inline-block font-semibold text-indigo-700 hover:underline">
          {actionText} →
        </Link>
      )}
    </article>
  );
}
