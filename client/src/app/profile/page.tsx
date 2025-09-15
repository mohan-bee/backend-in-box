// app/profile/page.tsx
import { getServerSession } from "next-auth"
import { authOptions } from "../api/auth/[...nextauth]/route"
import { redirect } from "next/navigation"
import LogoutButton from "../../components/LogoutButton"

export default async function ProfilePage() {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/api/auth/signin")
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold">Hello, {session.user?.name}</h1>
      <p>{session.user?.email}</p>
      <LogoutButton />
    </div>
  )
}
