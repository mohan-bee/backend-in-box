"use client";

export default function GoogleSignInButton() {
  const signInWithGoogle = () => {
    window.location.href = "http://localhost:8080/auth/google"; 
  };

  return (
    <button
      onClick={signInWithGoogle}
      className="rounded-md bg-[#4285F4] px-4 py-2 text-white shadow hover:bg-[#357AE8]"
    >
      Sign in with Google
    </button>
  );
}
