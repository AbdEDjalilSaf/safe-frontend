import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-md text-center space-y-6">
        <h1 className="text-3xl font-bold">
          Welcome to GoScore
        </h1>

        <p className="text-gray-600">
          Track analytics, manage your account, and access insights
          securely from one dashboard.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard"
            className="px-6 py-2 rounded bg-black text-white hover:opacity-90"
          >
            Dashboard
          </Link>

          <Link
            href="/forgot-password"
            className="px-6 py-2 rounded border border-black hover:border-white"
          >
            forgot-password
          </Link>
 
          <Link
            href="/reset-password"
            className="px-6 py-2 rounded border border-black hover:border-white"
          >
            Reset Password
          </Link>

          <Link
            href="/verify"
            className="px-6 py-2 rounded bg-black text-white hover:opacity-90"
          >
            Verify
          </Link>
        </div>
      </div>
    </main>
  );
}
