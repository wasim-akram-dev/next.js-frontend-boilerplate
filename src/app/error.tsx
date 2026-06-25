"use client";

import Link from "next/link";

const ErrorPage = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full text-center">
        <p className="text-6xl mb-4">⚠️</p>
        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Something went wrong
        </h1>
        <p className="text-sm text-gray-500 bg-gray-100 rounded-lg px-4 py-3 mb-6 wrap-break-word">
          {error.message || "An unexpected error occurred."}
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => reset()}
            className="px-5 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 transition-colors"
          >
            Go Home
          </Link>
        </div>
        {error.digest && (
          <p className="mt-6 text-xs text-gray-400">Digest: {error.digest}</p>
        )}
      </div>
    </div>
  );
};

export default ErrorPage;
