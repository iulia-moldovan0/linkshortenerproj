import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignInButton, SignUpButton } from "@/components";

export const metadata = {
  title: "Link Shortener - URL Shortening & Tracking",
};

export default async function Home() {
  const { userId } = await auth();

  // Redirect authenticated users to dashboard
  if (userId) {
    redirect("/dashboard");
  }

  // Public landing page for unauthenticated users
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 bg-opacity-80 dark:bg-opacity-80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">LinkShortener</div>
          <div className="flex gap-3">
            <SignInButton variant="secondary" size="md" />
            <SignUpButton variant="primary" size="md" />
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
          Simplify Your Links,<br />
          <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
            Track Your Growth
          </span>
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          Create short, memorable links and gain insights into how your audience engages with your content.
          Perfect for marketing campaigns, social media, and sharing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <SignUpButton variant="primary" size="lg">Get Started Free</SignUpButton>
          <SignInButton variant="secondary" size="lg">Sign In to Dashboard</SignInButton>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16">
          Powerful Features at Your Fingertips
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-slate-900 dark:hover:shadow-slate-800 dark:hover:shadow-2xl p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-blue-600 dark:text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Instant URL Shortening</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Convert long, unwieldy URLs into short, clean links in seconds. Perfect for sharing across all platforms.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-slate-900 dark:hover:shadow-slate-800 dark:hover:shadow-2xl p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-green-600 dark:text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Detailed Analytics</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Track clicks, visitor locations, and referrers. Get actionable insights to understand your audience better.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-slate-900 dark:hover:shadow-slate-800 dark:hover:shadow-2xl p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-purple-600 dark:text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Secure & Private</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Your data is protected with enterprise-grade security. We never sell or share your information.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-slate-900 dark:hover:shadow-slate-800 dark:hover:shadow-2xl p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-orange-600 dark:text-orange-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Custom Slugs</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Create branded, memorable URLs with custom slugs that reflect your brand identity and content.
            </p>
          </div>

          {/* Feature 5 */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-slate-900 dark:hover:shadow-slate-800 dark:hover:shadow-2xl p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-red-600 dark:text-red-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Link Management</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Organize and manage all your links in one place. Edit, delete, or pause links with a single click.
            </p>
          </div>

          {/* Feature 6 */}
          <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg hover:shadow-xl dark:shadow-slate-900 dark:hover:shadow-slate-800 dark:hover:shadow-2xl p-8 hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-indigo-600 dark:text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Advanced Options</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Set expiration dates, password protection, and customize redirect behavior to suit your needs.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white dark:bg-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            Join thousands of users who are already shortening links and tracking engagement with LinkShortener.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <SignUpButton variant="primary" size="lg">Create Your Account</SignUpButton>
            <SignInButton variant="secondary" size="lg">Already a Member?</SignInButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-slate-950 text-gray-300 dark:text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Security</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Cookies</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white dark:text-gray-100 font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white dark:hover:text-gray-200 transition-colors">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 dark:border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm">&copy; 2026 LinkShortener. All rights reserved.</p>
            <p className="text-sm mt-4 md:mt-0">Built with Next.js, React, and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
