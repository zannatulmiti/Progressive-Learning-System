import { useLocation } from "react-router-dom";

const PagePlaceholder = () => {
  const location = useLocation();

  const currentPage = location.pathname.split("/").filter(Boolean).pop();

  const pageTitle = currentPage
    ? currentPage
        .replaceAll("-", " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "Home";

  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold text-gray-900">{pageTitle}</h1>

      <p className="mt-3 text-gray-500">This page is under development.</p>
    </main>
  );
};

export default PagePlaceholder;
