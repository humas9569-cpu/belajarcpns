import Link from "next/link";
import { Award } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50/90 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 rounded-2xl bg-slate-900 px-4 py-2.5 text-white shadow-subtle hover:bg-slate-800 transition-all focus-ring"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-600 text-white">
              <Award className="h-4 w-4" />
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight">
              Simulasi CPNS SKD
            </span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
