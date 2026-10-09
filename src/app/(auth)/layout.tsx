import Link from "next/link";
import { Award } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-3.5 py-2 text-white shadow-xs hover:bg-slate-800 transition-colors"
          >
            <Award className="h-5 w-5 text-teal-400" />
            <span className="font-bold text-base tracking-tight">
              Simulasi CPNS SKD
            </span>
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
