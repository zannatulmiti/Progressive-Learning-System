import "./App.css";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useParams,
} from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { ProgressProvider } from "@/context/ProgressContext";
import Navbar from "./components/navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import PagePlaceholder from "./components/pagePlaceholder";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import CourseDetails from "./pages/CourseDetails";
import Lesson from "./pages/Lesson";
import Quiz from "./pages/Quiz";
import Signup from "./pages/(auth)/signup";
import SignupForm from "./pages/(auth)/signupform";
import Login from "./pages/(auth)/login";
import LoginForm from "./pages/(auth)/loginform";
import type { Role } from "@/types";

const validRoles: Role[] = ["student", "instructor", "admin"];

const LoginFormRoute = () => {
  const { role } = useParams<{ role: string }>();
  if (!role || !validRoles.includes(role as Role))
    return <Navigate to="/login" replace />;
  return <LoginForm role={role as Role} />;
};

const SignupFormRoute = () => {
  const { role } = useParams<{ role: string }>();
  if (!role || !validRoles.includes(role as Role))
    return <Navigate to="/signup" replace />;
  return <SignupForm role={role as Role} />;
};

function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetails />} />
            <Route path="/categories" element={<PagePlaceholder />} />
            <Route path="/about" element={<PagePlaceholder />} />
            <Route path="/contact" element={<PagePlaceholder />} />

            <Route path="/signup" element={<Signup />} />
            <Route path="/signup/:role" element={<SignupFormRoute />} />
            <Route path="/login" element={<Login />} />
            <Route path="/login/:role" element={<LoginFormRoute />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/profile" element={<PagePlaceholder />} />
              <Route path="/settings" element={<PagePlaceholder />} />
              <Route path="/notifications" element={<PagePlaceholder />} />
              <Route
                path="/courses/:courseId/chapters/:chapterId/lessons/:lessonId"
                element={<Lesson />}
              />
              <Route
                path="/courses/:courseId/chapters/:chapterId/quiz"
                element={<Quiz />}
              />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["student"]} />}>
              <Route path="/my-learning" element={<PagePlaceholder />} />
              <Route path="/exams" element={<PagePlaceholder />} />
            </Route>

            <Route
              element={
                <ProtectedRoute allowedRoles={["student", "instructor"]} />
              }
            >
              <Route path="/assignments" element={<PagePlaceholder />} />
            </Route>

            <Route
              element={
                <ProtectedRoute allowedRoles={["instructor", "admin"]} />
              }
            >
              <Route path="/dashboard" element={<PagePlaceholder />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["instructor"]} />}>
              <Route path="/my-courses" element={<PagePlaceholder />} />
              <Route path="/create-course" element={<PagePlaceholder />} />
              <Route path="/students" element={<PagePlaceholder />} />
              <Route path="/analytics" element={<PagePlaceholder />} />
            </Route>

            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/users" element={<PagePlaceholder />} />
              <Route path="/manage-courses" element={<PagePlaceholder />} />
              <Route path="/manage-categories" element={<PagePlaceholder />} />
              <Route path="/instructors" element={<PagePlaceholder />} />
              <Route path="/reports" element={<PagePlaceholder />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </AuthProvider>
  );
}

export default App;
