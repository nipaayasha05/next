import Link from "next/link";

export default function Header() {
  return (
    <header className="p-4 border-b-2 border-gray-500 flex justify-between items-center flex-wrape">
      <h2 className="font-semibold text-lg">Dev-Story</h2>
      <nav className="flex justify-around gap-5">
        <Link href="/">Home</Link>
        <Link href="/dashboard">Dashboard</Link>
        <Link href="/tutorials">Tutorials</Link>
        <Link href="/register">Register</Link> <Link href="/login">Login</Link>
      </nav>
    </header>
  );
}
