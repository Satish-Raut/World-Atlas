import { NavLink, useRouteError } from "react-router-dom";

export const ErrorPage = () => {
  const error = useRouteError();
  console.log(error);

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center px-4">
      <h1 className="text-6xl font-bold text-red-600 mb-4">
        {error?.status || "404"}
      </h1>
      <h2 className="text-2xl font-semibold mb-2">
        Oops! An error occurred.
      </h2>
      {error?.data && (
        <p className="text-gray-600 mb-6">{error.data}</p>
      )}
      <NavLink to="/">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Go Home
        </button>
      </NavLink>
    </div>
  );
};
