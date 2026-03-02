import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export const metadata = {
  title: "Link Shortener",
};

export default async function Home() {
  const { userId } = await auth();

  // Redirect authenticated users to dashboard
  if (userId) {
    redirect("/dashboard");
  }

  // Public landing page for unauthenticated users
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Link Shortener</h1>
        <p className="text-xl text-gray-600 mb-8">Shorten, track, and manage your URLs</p>
      </div>
    </main>
  );
}
