import AuthShell from "@/components/auth/AuthShell";
import AuthHeader from "@/components/auth/AuthHeader";
import AuthSwitch from "@/components/auth/AuthSwitch";
import GoogleButton from "@/components/auth/GoogleButton";
import OrDivider from "@/components/auth/OrDivider";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: "Sign in | Estate Zone",
};

export default function LoginPage() {
  return (
    <AuthShell
      visual={{
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80",
        quote: "Home is not a place, it's a feeling.",
        author: "Estate Zone",
      }}
    >
      <AuthHeader
        eyebrow="Welcome back"
        title="Sign in"
        subtitle="Continue your journey to the perfect home."
      />
      <GoogleButton />
      <OrDivider />
      <LoginForm />
      <AuthSwitch text="New to Estate Zone?" linkText="Create an account" href="/register" />
    </AuthShell>
  );
}
