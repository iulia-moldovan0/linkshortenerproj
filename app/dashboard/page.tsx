import { auth } from "@clerk/nextjs/server";

export const metadata = {
  title: "Dashboard - Link Shortener",
};

export default async function Dashboard() {
  const { userId } = await auth();

  // User is automatically protected by middleware
  // This page will never render if userId is null

  return (
    <div>
      <h1>Dashboard</h1>
    </div>
  );
}
