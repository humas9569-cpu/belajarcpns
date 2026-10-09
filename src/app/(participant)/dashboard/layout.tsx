import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { ParticipantShell } from "@/components/layout/participant-shell";

export default async function ParticipantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  // Jika akun adalah admin, arahkan ke konsol admin
  if (user.role === "ADMIN") {
    redirect("/admin");
  }

  return <ParticipantShell user={user}>{children}</ParticipantShell>;
}

