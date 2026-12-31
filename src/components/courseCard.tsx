import type { Course } from "@/types";
import { Link } from "react-router-dom";
import { Clock, BookOpen, Star, Users } from "lucide-react";

interface CourseCardProps {
  course: Course;
}

const CourseCard = ({ course }: CourseCardProps) => {
  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-48 overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#6938C0]">
          {course.category}
        </span>
      </div>
      <div className="space-y-3 p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-gray-500">
            {course.level}
          </span>
          <div className="flex items-center gap-1 text-sm">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{course.rating}</span>
          </div>
        </div>
        <h3 className="line-clamp-2 text-lg font-bold text-gray-800">
          {course.title}
        </h3>
        <p className="text-sm text-gray-500">By {course.instructor}</p>
        <p className="line-clamp-2 text-sm leading-relaxed text-gray-600">
          {course.description}
        </p>
        <div className="flex flex-wrap items-center gap-4 border-t border-gray-100 pt-3 text-xs text-gray-500">
          <div className="flex items-center gap-1">
            <Clock size={14} />
            {course.duration}
          </div>
          <div className="flex items-center gap-1">
            <BookOpen size={14} />
            {course.lessons} Lessons
          </div>
          <div className="flex items-center gap-1">
            <Users size={14} />
            {course.students.toLocaleString()}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <span className="text-xl font-bold text-[#6938C0]">
            {course.price === 0 ? "Free" : `$${course.price}`}
          </span>
          <Link
            to={`/courses/${course.id}`}
            className="rounded-lg bg-gradient-to-r from-[#9860E8] to-[#6938C0] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            View Course
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
