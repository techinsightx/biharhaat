import type { Metadata } from "next";
import PageShell from "../../components/PageShell";
import LoginForm from "../../components/LoginForm";

export const metadata: Metadata = {
  title: "Login | Biharhaat",
};

// sirf apni site ke andar ka rasta maanenge
function safeNext(value?: string) {
  if (value && value.startsWith("/") && !value.startsWith("//")) return value;
  return "/";
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <PageShell>
      <div className="px-5 py-14 sm:px-8 sm:py-20">
        <LoginForm next={safeNext(next)} />
      </div>
    </PageShell>
  );
}