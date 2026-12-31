import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  PlayCircle,
} from "lucide-react";
import chapters from "@/data/chapters.json";
import courses from "@/data/courses.json";
import type { Chapter, Course } from "@/types";
import { useProgress } from "@/context/ProgressContext";

const allChapters = chapters as Chapter[];
const allCourses = courses as Course[];

const Lesson = () => {
  const { courseId, chapterId, lessonId } = useParams();
  const navigate = useNavigate();
  const { isLessonCompleted, markLessonCompleted, hasPassedQuiz } =
    useProgress();

  const course = allCourses.find((item) => item.id === Number(courseId));
  const chapter = allChapters.find(
    (item) =>
      item.id === Number(chapterId) && item.courseId === Number(courseId),
  );
  const lesson = chapter?.lessons.find((item) => item.id === Number(lessonId));
  const courseChapters = allChapters
    .filter((item) => item.courseId === Number(courseId))
    .sort((a, b) => a.order - b.order);
  const chapterIndex = courseChapters.findIndex(
    (item) => item.id === chapter?.id,
  );
  const unlocked =
    chapterIndex === 0 ||
    (chapterIndex > 0 &&
      hasPassedQuiz(courseChapters[chapterIndex - 1].quiz.id));

  if (!course || !chapter || !lesson || !unlocked)
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Lesson unavailable</h1>
        <p className="mt-2 text-gray-500">
          This lesson may be locked or does not exist.
        </p>
        <Link
          to={`/courses/${courseId}`}
          className="mt-5 inline-block text-[#6938C0]"
        >
          Return to course
        </Link>
      </main>
    );

  const completed = isLessonCompleted(lesson.id);
  const lessonIndex = chapter.lessons.findIndex(
    (item) => item.id === lesson.id,
  );
  const nextLesson = chapter.lessons[lessonIndex + 1];

  const handleComplete = () => {
    markLessonCompleted(lesson.id);
    if (nextLesson)
      navigate(
        `/courses/${course.id}/chapters/${chapter.id}/lessons/${nextLesson.id}`,
      );
    else navigate(`/courses/${course.id}`);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link
        to={`/courses/${course.id}`}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#6938C0]"
      >
        <ArrowLeft size={16} /> Back to {course.title}
      </Link>
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
        <p className="text-sm font-semibold text-[#6938C0]">
          Chapter {chapter.order} · {chapter.title}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          {lesson.title}
        </h1>
        <div className="mt-3 flex items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Clock size={15} />
            {lesson.duration}
          </span>
          <span className="flex items-center gap-1">
            {lesson.type === "video" ? (
              <PlayCircle size={15} />
            ) : (
              <FileText size={15} />
            )}
            {lesson.type}
          </span>
        </div>
        {lesson.type === "video" && lesson.videoUrl && (
          <div className="mt-8 flex aspect-video items-center justify-center rounded-xl bg-gray-950 text-center text-white">
            <div>
              <PlayCircle className="mx-auto mb-2" size={48} />
              <p className="text-sm text-gray-300">Demo video placeholder</p>
              <a
                href={lesson.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-block text-sm text-purple-300 underline"
              >
                Open sample video link
              </a>
            </div>
          </div>
        )}
        <div className="prose prose-gray mt-8 max-w-none">
          <h2 className="text-xl font-bold">Lesson content</h2>
          <p className="leading-8 text-gray-600">{lesson.content}</p>
        </div>
        {completed && (
          <p className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-700">
            <CheckCircle2 size={18} /> Lesson completed
          </p>
        )}
        <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-gray-100 pt-6">
          <Link
            to={`/courses/${course.id}`}
            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-600"
          >
            Course curriculum
          </Link>
          <button
            onClick={handleComplete}
            className="rounded-lg bg-gradient-to-r from-[#9860E8] to-[#6938C0] px-5 py-2.5 text-sm font-semibold text-white"
          >
            {completed ? "Continue" : "Mark as completed"}
          </button>
        </div>
      </div>
    </main>
  );
};

export default Lesson;
