"use client";

import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import coursesData from "@/data/courses.json";
import type { Course } from "@/types/course";

export default function CourseDetailPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const { addItem, isInCart } = useCart();
  const buyNow = searchParams.get("buy") === "1";

  const course = (coursesData as Course[]).find((c) => c.id === params.id);

  if (!course) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16">
        <h1 className="text-2xl font-bold text-slate-900">Course not found</h1>
        <Link href="/courses" className="mt-4 text-indigo-600 hover:underline">
          Back to courses
        </Link>
      </main>
    );
  }

  const inCart = isInCart(course.id);

  const handleAddToCart = () => {
    addItem(course);
    if (buyNow) {
      window.location.href = "/cart";
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <div className="aspect-video overflow-hidden rounded-2xl bg-slate-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            {course.title}
          </h1>
          <p className="mt-2 text-lg text-slate-600">{course.instructor}</p>
          <div className="mt-6 flex items-center gap-4">
            <span className="text-amber-500">★ {course.rating}</span>
            <span className="text-slate-500">
              {(course.students / 1000).toFixed(0)}K students
            </span>
          </div>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">
              {course.price === 0 ? "Free" : `$${course.price.toFixed(2)}`}
            </span>
            {course.originalPrice > 0 && course.price < course.originalPrice && (
              <span className="text-lg text-slate-400 line-through">
                ${course.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <div className="mt-8 flex gap-4">
            <button
              onClick={handleAddToCart}
              disabled={inCart}
              className="flex-1 rounded-lg bg-indigo-600 py-3 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {inCart ? "In Cart" : "Add to Cart"}
            </button>
            <Link
              href="/cart"
              className="flex-1 rounded-lg border-2 border-indigo-600 py-3 text-center font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
