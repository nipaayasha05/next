import Link from "next/link";

export default function Layout({ children }) {
  return (
    <div className="grid grid-cols-12 gap-5">
      {" "}
      <div className="col-end-3 border-r-2 min-h-screen">
        <div className="flex flex-col gap-5">
          {" "}
          <Link
            className="py-2 px-4 hover:bg-gray-200 bg-sky-300"
            href="/dashboard/about"
          >
            About
          </Link>
          <Link
            className="py-2 px-4 hover:bg-gray-200 bg-sky-300 w-full"
            href="/dashboard/profile"
          >
            Profile
          </Link>
          <Link
            className="py-2 px-4 hover:bg-gray-200 bg-sky-300"
            href="/dashboard/settings"
          >
            Settings
          </Link>
        </div>
      </div>
      <div className="col-span-9">{children}</div>
    </div>
  );
}
