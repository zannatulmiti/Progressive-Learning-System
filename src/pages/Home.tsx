import CourseCard from "@/components/courseCard";
import coursesData from "@/data/courses.json";
import type { Course } from "@/types";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, GraduationCap, Users } from "lucide-react";

const Home = () => {
  const courses = coursesData as Course[];

  // Show top 3 courses based on rating
  const featuredCourses = [...courses]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#9860E8] to-[#6938C0] px-6 py-20 text-white md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <span className="mb-5 inline-block rounded-full bg-white/20 px-4 py-2 text-sm font-medium">
              Learn Today, Lead Tomorrow
            </span>

            <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
              Unlock Your Potential With Online Learning
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-purple-100 md:text-lg">
              Explore high-quality courses, learn from experienced instructors,
              and develop the skills you need to build a successful future.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#6938C0] transition hover:bg-purple-50"
              >
                Explore Courses
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/signup"
                className="rounded-xl border border-white/60 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                Get Started
              </Link>
            </div>

            {/* Statistics */}
            <div className="mt-12 flex flex-wrap gap-8">
              <div>
                <div className="flex items-center gap-2">
                  <BookOpen size={20} />
                  <span className="text-2xl font-bold">{courses.length}+</span>
                </div>
                <p className="mt-1 text-sm text-purple-100">Courses</p>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <GraduationCap size={22} />
                  <span className="text-2xl font-bold">Expert</span>
                </div>
                <p className="mt-1 text-sm text-purple-100">Instructors</p>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <Users size={21} />
                  <span className="text-2xl font-bold">Learn</span>
                </div>
                <p className="mt-1 text-sm text-purple-100">Together</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-white/10 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
              alt="Students learning together"
              className="relative h-72 w-full rounded-3xl object-cover shadow-2xl md:h-[420px]"
            />
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-semibold text-[#9860E8]">OUR COURSES</span>
              <h2 className="mt-2 text-3xl font-bold text-gray-800 md:text-4xl">
                Featured Courses
              </h2>
              <p className="mt-3 text-gray-500">
                Explore our highest-rated courses and start learning.
              </p>
            </div>

            <Link
              to="/courses"
              className="flex items-center gap-2 font-semibold text-[#6938C0] hover:underline"
            >
              View All Courses
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="px-6 pb-20 md:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-[#9860E8] to-[#6938C0] px-6 py-12 text-center text-white md:px-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to Start Your Learning Journey?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-purple-100">
            Join our learning community and take the next step toward achieving
            your goals.
          </p>

          <Link
            to="/signup"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3 font-semibold text-[#6938C0] transition hover:bg-purple-50"
          >
            Join Us Today
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 px-6 py-12 text-gray-300 md:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-white">
              Edu<span className="text-[#9860E8]">Path</span>
            </h2>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Empowering learners with quality education and practical skills
              for a better future.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white">
                  Courses
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white">
                  Login
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-white">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>Email: support@edupath.com</li>
              <li>Available Online</li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Edu-Path. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;
