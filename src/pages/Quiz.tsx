import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import chapters from "@/data/chapters.json";
import courses from "@/data/courses.json";
import type { Chapter, Course } from "@/types";
import { useProgress } from "@/context/ProgressContext";

const allChapters = chapters as Chapter[];
const allCourses = courses as Course[];

const Quiz = () => {
  const { courseId, chapterId } = useParams();
  const {
    isLessonCompleted,
    hasPassedQuiz,
    getLatestAttempt,
    saveQuizAttempt,
  } = useProgress();
  const course = allCourses.find((item) => item.id === Number(courseId));
  const chapter = allChapters.find(
    (item) =>
      item.id === Number(chapterId) && item.courseId === Number(courseId),
  );
  const courseChapters = allChapters
    .filter((item) => item.courseId === Number(courseId))
    .sort((a, b) => a.order - b.order);
  const chapterIndex = courseChapters.findIndex(
    (item) => item.id === chapter?.id,
  );
  const previousChapterPassed =
    chapterIndex <= 0 ||
    (chapterIndex > 0 &&
      hasPassedQuiz(courseChapters[chapterIndex - 1].quiz.id));
  const lessonsComplete = Boolean(
    chapter?.lessons.every((lesson) => isLessonCompleted(lesson.id)),
  );

  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastScore, setLastScore] = useState<number | null>(null);

  const questions = chapter?.quiz.questions ?? [];
  const score = useMemo(
    () =>
      questions.reduce(
        (total, question) =>
          total + (answers[question.id] === question.correctAnswer ? 1 : 0),
        0,
      ),
    [answers, questions],
  );

  if (!course || !chapter || !previousChapterPassed || !lessonsComplete)
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold">Quiz unavailable</h1>
        <p className="mt-2 text-gray-500">
          Complete all lessons in this chapter and unlock it before taking the
          quiz.
        </p>
        <Link
          to={`/courses/${courseId}`}
          className="mt-5 inline-block text-[#6938C0]"
        >
          Return to course
        </Link>
      </main>
    );

  const latestAttempt = getLatestAttempt(chapter.quiz.id);

  const handleSubmit = () => {
    if (Object.keys(answers).length !== questions.length) return;
    const passed = score >= chapter.quiz.passingScore;
    saveQuizAttempt(chapter.quiz.id, {
      score,
      total: questions.length,
      passed,
      attemptedAt: new Date().toISOString(),
    });
    setLastScore(score);
    setSubmitted(true);
  };

  const handleRetake = () => {
    setAnswers({});
    setSubmitted(false);
    setLastScore(null);
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Link
        to={`/courses/${course.id}`}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#6938C0]"
      >
        <ArrowLeft size={16} /> Back to course
      </Link>
      <div className="mt-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-[#6938C0]">
              {course.title} · Chapter {chapter.order}
            </p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900">
              {chapter.quiz.title}
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Answer all 10 questions. You need at least 7 correct answers to
              pass.
            </p>
          </div>
          <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-[#6938C0]">
            Pass mark: 7/10
          </span>
        </div>
        {latestAttempt && (
          <p className="mt-5 rounded-lg bg-gray-50 p-3 text-sm text-gray-600">
            Previous attempt:{" "}
            <strong>
              {latestAttempt.score}/{latestAttempt.total}
            </strong>{" "}
            · {latestAttempt.passed ? "Passed" : "Not passed"}
          </p>
        )}
        {!submitted ? (
          <>
            <div className="mt-7 space-y-6">
              {questions.map((question, index) => (
                <section
                  key={question.id}
                  className="rounded-xl border border-gray-200 p-4 sm:p-5"
                >
                  <p className="font-semibold text-gray-900">
                    {index + 1}. {question.question}
                  </p>
                  <div className="mt-4 grid gap-2">
                    {question.options.map((option, optionIndex) => (
                      <label
                        key={optionIndex}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition ${answers[question.id] === optionIndex ? "border-[#9860E8] bg-purple-50" : "border-gray-200 hover:bg-gray-50"}`}
                      >
                        <input
                          type="radio"
                          name={`question-${question.id}`}
                          checked={answers[question.id] === optionIndex}
                          onChange={() =>
                            setAnswers((previous) => ({
                              ...previous,
                              [question.id]: optionIndex,
                            }))
                          }
                          className="mt-0.5 accent-[#6938C0]"
                        />
                        <span className="text-gray-700">{option}</span>
                      </label>
                    ))}
                  </div>
                </section>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
              <p className="text-sm text-gray-500">
                {Object.keys(answers).length}/{questions.length} answered
              </p>
              <button
                disabled={Object.keys(answers).length !== questions.length}
                onClick={handleSubmit}
                className="rounded-lg bg-gradient-to-r from-[#9860E8] to-[#6938C0] px-6 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Submit Quiz
              </button>
            </div>
          </>
        ) : (
          <div className="mt-8 rounded-2xl bg-gray-50 p-7 text-center">
            {lastScore !== null && lastScore >= chapter.quiz.passingScore ? (
              <>
                <Trophy className="mx-auto text-yellow-500" size={48} />
                <h2 className="mt-3 text-2xl font-bold text-green-700">
                  Congratulations! You passed.
                </h2>
              </>
            ) : (
              <>
                <XCircle className="mx-auto text-red-500" size={48} />
                <h2 className="mt-3 text-2xl font-bold text-red-600">
                  You did not pass this time.
                </h2>
              </>
            )}
            <p className="mt-3 text-4xl font-bold text-gray-900">
              {lastScore}/{questions.length}
            </p>
            <p className="mt-2 text-sm text-gray-500">
              {lastScore !== null && lastScore >= chapter.quiz.passingScore
                ? "The next chapter is now unlocked."
                : "You need at least 7 correct answers. You can try again."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {lastScore !== null && lastScore < chapter.quiz.passingScore && (
                <button
                  onClick={handleRetake}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6938C0] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <RotateCcw size={16} /> Retake Quiz
                </button>
              )}
              {lastScore !== null && lastScore >= chapter.quiz.passingScore && (
                <Link
                  to={`/courses/${course.id}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#6938C0] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <CheckCircle2 size={16} /> Continue to course
                </Link>
              )}
              <Link
                to={`/courses/${course.id}`}
                className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600"
              >
                Course curriculum
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Quiz;
