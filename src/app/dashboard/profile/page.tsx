import { getSessionUser } from "@/lib/auth";
export default async function Page() {
  const user = await getSessionUser();
  if (!user) return null;
  return (
    <main>
      <h1 className="text-3xl font-bold text-navy">Profile</h1>
      <p className="mt-3">{user.displayName}</p>
      <p>{user.email}</p>
      <p className="mt-4 text-sm"><a className="text-brand" href="/unsubscribe">Email preferences and unsubscribe</a></p>
    </main>
  );
}
