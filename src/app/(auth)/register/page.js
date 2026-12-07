import AuthShell from "@/components/auth/AuthShell";
import AuthHeader from "@/components/auth/AuthHeader";
import AuthSwitch from "@/components/auth/AuthSwitch";
import GoogleButton from "@/components/auth/GoogleButton";
import OrDivider from "@/components/auth/OrDivider";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: "Create account | Estate Zone",
};

export default function RegisterPage() {
  return (
    <AuthShell
      visual={{
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80",
        quote: "Every great story starts with the right door.",
        author: "Estate Zone",
      }}
    >
      <AuthHeader
        eyebrow="Join us"
        title="Create account"
        subtitle="Find, save and book your dream property."
      />
      <GoogleButton />
      <OrDivider />
      <RegisterForm />
      <AuthSwitch text="Already have an account?" linkText="Sign in" href="/login" />
    </AuthShell>
  );
}
