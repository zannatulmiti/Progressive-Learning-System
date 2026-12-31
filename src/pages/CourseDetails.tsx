import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  PlayCircle,
  Trophy,
} from "lucide-react";
import courses from "@/data/courses.json";
import chapters from "@/data/chapters.json";
import type { Chapter, Course } from "@/types";
import { useProgress } from "@/context/ProgressContext";

const allCourses = courses as Course[];
const allChapters = chapters as Chapter[];

const CourseDetails = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = allCourses.find((item) => item.id === Number(courseId));
  const courseChapters = allChapters
    .filter((chapter) => chapter.courseId === Number(courseId))
    .sort((a, b) => a.order - b.order);

  const { isLessonCompleted, hasPassedQuiz, getLatestAttempt } = useProgress();

  if (!course) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold">Course not found</h1>
        <Link className="mt-4 inline-block text-[#6938C0]" to="/courses">
          Back to courses
        </Link>
      </main>
    );
  }

  const isChapterUnlocked = (index: number) =>
    index === 0 || hasPassedQuiz(courseChapters[index - 1].quiz.id);
  const completedChapters = courseChapters.filter(
    (chapter) =>
      chapter.lessons.every((lesson) => isLessonCompleted(lesson.id)) &&
      hasPassedQuiz(chapter.quiz.id),
  ).length;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link
        to="/courses"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-[#6938C0]"
      >
        <ArrowLeft size={17} /> Back to courses
      </Link>
      <section className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200">
        <div className="grid md:grid-cols-[1.1fr_1fr]">
          <img
            src={course.image}
            alt={course.title}
            className="h-64 w-full object-cover md:h-full"
          />
          <div className="p-6 md:p-9">
            <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-[#6938C0]">
              {course.category}
            </span>
            <h1 className="mt-4 text-3xl font-bold text-gray-900">
              {course.title}
            </h1>
            <p className="mt-3 leading-7 text-gray-600">{course.description}</p>
            <p className="mt-4 text-sm text-gray-500">
              Instructor:{" "}
              <span className="font-semibold text-gray-800">
                {course.instructor}
              </span>
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-gray-600">
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {course.duration}
              </span>
              <span className="flex items-center gap-2">
                <BookOpen size={16} />
                {course.lessons} lessons
              </span>
              <span className="flex items-center gap-2">
                <Trophy size={16} />
                {course.level}
              </span>
            </div>
            <div className="mt-7">
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-gray-700">
                  Chapter progress
                </span>
                <span className="font-semibold text-[#6938C0]">
                  {completedChapters}/{courseChapters.length} completed
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-[#6938C0] transition-all"
                  style={{
                    width: `${courseChapters.length ? (completedChapters / courseChapters.length) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-gray-900">
            Course Curriculum
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Complete every lesson and pass its quiz with at least 7/10 to unlock
            the next chapter.
          </p>
        </div>
        <div className="space-y-4">
          {courseChapters.map((chapter, index) => {
            const unlocked = isChapterUnlocked(index);
            const lessonsDone = chapter.lessons.filter((lesson) =>
              isLessonCompleted(lesson.id),
            ).length;
            const passed = hasPassedQuiz(chapter.quiz.id);
            const latest = getLatestAttempt(chapter.quiz.id);
            return (
              <article
                key={chapter.id}
                className={`rounded-2xl border bg-white p-5 shadow-sm ${unlocked ? "border-gray-200" : "border-gray-100 opacity-75"}`}
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="flex gap-3">
                    <div
                      className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${passed ? "bg-green-100 text-green-700" : unlocked ? "bg-purple-100 text-[#6938C0]" : "bg-gray-100 text-gray-400"}`}
                    >
                      {passed ? (
                        <CheckCircle2 size={21} />
                      ) : unlocked ? (
                        <PlayCircle size={21} />
                      ) : (
                        <Lock size={20} />
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                        Chapter {chapter.order}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-gray-900">
                        {chapter.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-500">
                        {chapter.description}
                      </p>
                      <p className="mt-2 text-xs text-gray-500">
                        {chapter.duration} · {chapter.lessons.length} lessons ·
                        10 quiz questions
                      </p>
                    </div>
                  </div>
                  <div className="sm:text-right">
                    {passed ? (
                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                        Passed · {latest?.score ?? 7}/10
                      </span>
                    ) : unlocked ? (
                      <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-[#6938C0]">
                        Available
                      </span>
                    ) : (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                        Locked
                      </span>
                    )}
                    <p className="mt-2 text-xs text-gray-500">
                      {lessonsDone}/{chapter.lessons.length} lessons completed
                    </p>
                  </div>
                </div>
                {unlocked && (
                  <div className="mt-5 space-y-2 border-t border-gray-100 pt-4">
                    {chapter.lessons.map((lesson, lessonIndex) => (
                      <Link
                        key={lesson.id}
                        to={`/courses/${course.id}/chapters/${chapter.id}/lessons/${lesson.id}`}
                        className="flex items-center justify-between rounded-xl px-3 py-3 transition hover:bg-purple-50"
                      >
                        <span className="flex items-center gap-3 text-sm text-gray-700">
                          <span className="text-xs text-gray-400">
                            {lessonIndex + 1}.
                          </span>
                          {lesson.title}
                        </span>
                        <span className="flex items-center gap-2 text-xs text-gray-500">
                          {isLessonCompleted(lesson.id) ? (
                            <CheckCircle2
                              size={16}
                              className="text-green-600"
                            />
                          ) : (
                            <PlayCircle size={16} />
                          )}
                          {lesson.duration}
                        </span>
                      </Link>
                    ))}
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gray-50 p-3">
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          {chapter.quiz.title}
                        </p>
                        <p className="text-xs text-gray-500">
                          Pass mark: 7/10 · Retakes allowed
                        </p>
                      </div>
                      <Link
                        to={`/courses/${course.id}/chapters/${chapter.id}/quiz`}
                        className={`rounded-lg px-4 py-2 text-sm font-semibold ${chapter.lessons.every((lesson) => isLessonCompleted(lesson.id)) ? "bg-gradient-to-r from-[#9860E8] to-[#6938C0] text-white" : "cursor-not-allowed bg-gray-200 text-gray-500"}`}
                        onClick={(event) => {
                          if (
                            !chapter.lessons.every((lesson) =>
                              isLessonCompleted(lesson.id),
                            )
                          )
                            event.preventDefault();
                        }}
                      >
                        {passed ? "Retake Quiz" : "Start Quiz"}
                      </Link>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
};

export default CourseDetails;
