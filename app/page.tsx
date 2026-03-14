import Hero from "@/components/Hero";
import CoursesGrid from "@/components/CoursesGrid";
import coursesData from "@/data/courses.json";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            All Courses
          </h2>
          <p className="mt-2 text-slate-600">
            10 courses — new content added every month
          </p>
        </div>
        <CoursesGrid courses={coursesData} />
      </section>
    </main>
  );
}
