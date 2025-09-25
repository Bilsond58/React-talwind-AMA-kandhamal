import React from "react";

export default function Home() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const name = localStorage.getItem("userFullName") || "Guest";

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-50">
      <h1 className="text-3xl font-bold text-green-700">Welcome, {name} 👋</h1>
      {isLoggedIn ? (
        <div className="mt-6 space-x-4">
          <a href="/edit-profile" className="bg-green-600 text-white px-4 py-2 rounded">
            Edit Profile
          </a>
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/login";
            }}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      ) : (
        <div className="mt-6 space-x-4">
          <a href="/login" className="bg-green-600 text-white px-4 py-2 rounded">
            Login
          </a>
          <a href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded">
            Sign Up
          </a>
        </div>
      )}
    </div>
  );
}
