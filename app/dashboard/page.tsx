import { auth } from "@clerk/nextjs/server";

export const metadata = {
  title: "Dashboard - Link Shortener",
};

export default async function Dashboard() {
  const { userId } = await auth();

  // User is automatically protected by middleware
  // This page will never render if userId is null

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-950 dark:to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-300">Welcome to your link management dashboard</p>
      </div>
    </div>
  );
}
