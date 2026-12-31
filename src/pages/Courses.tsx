import CourseCard from "@/components/courseCard";
import type { Course } from "@/types";
import coursesData from "@/data/courses.json";

const Courses = () => {
  const courseList = coursesData as Course[];

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10 md:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Explore Courses</h1>
          <p className="mt-2 text-gray-500">
            Discover courses and start learning something new.
          </p>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courseList.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
