import GoogleSignInButton from "../../components/GoogleSignInButton";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center p-6">
      <h1 className="text-2xl font-bold mb-4">Sign In</h1>
      <GoogleSignInButton />
    </div>
  );
}
