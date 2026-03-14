"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { user } = useAuth();
  const { items, removeItem, clearCart } = useCart();
  const total = items.reduce((sum, c) => sum + c.price, 0);

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
          <p className="mt-2 text-slate-600">
            Add courses from our catalog to get started.
          </p>
          <Link
            href="/courses"
            className="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Browse Courses
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Shopping Cart
      </h1>
      <p className="mt-2 text-slate-600">
        {items.length} {items.length === 1 ? "course" : "courses"} in your cart
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="space-y-6">
            {items.map((course) => (
              <div
                key={course.id}
                className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                <div className="h-24 w-40 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="text-sm text-slate-500">{course.instructor}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900">
                      {course.price === 0
                        ? "Free"
                        : `$${course.price.toFixed(2)}`}
                    </span>
                    <button
                      onClick={() => removeItem(course.id)}
                      className="text-sm font-medium text-red-600 hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">
              Order Summary
            </h3>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal ({items.length} items)</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-4">
              <div className="flex justify-between text-lg font-bold text-slate-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>
            {user ? (
              <button
                onClick={() => {
                  alert("Thank you for your purchase! (Demo - no payment processed)");
                  clearCart();
                }}
                className="mt-6 w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Buy Now
              </button>
            ) : (
              <div className="mt-6 space-y-3">
                <p className="text-sm text-slate-600">
                  Sign in to complete your purchase.
                </p>
                <Link
                  href="/sign-in?redirect=/cart"
                  className="block w-full rounded-lg bg-indigo-600 py-3 text-center font-semibold text-white transition-colors hover:bg-indigo-700"
                >
                  Sign In to Buy
                </Link>
              </div>
            )}
            <Link
              href="/courses"
              className="mt-4 block text-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
