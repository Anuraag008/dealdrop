import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ErrorPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-50 flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Authentication Error
        </h1>
        <p className="text-gray-600 mb-8">
          Something went wrong during the sign-in process. Please try again.
        </p>
        <Link href="/">
          <Button className="bg-orange-500 hover:bg-orange-600 w-full">
            Back to Home
          </Button>
        </Link>
      </div>
    </main>
  );
}
