import Link from "next/link";

export default function Home() {
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold mb-4">
        Appointment Booking System
      </h1>

      <div className="space-x-4">
        <Link href="/signup" className="underline">
          Sign Up
        </Link>
        <Link href="/login" className="underline">
          Login
        </Link>
      </div>
    </main>
  );
}
