import Link from "next/link";
import sql from "@/lib/db";
import type { StudyGroup } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function GroupsPage() {
  const groups = (await sql`
    SELECT id, name, subject, description, owner_id, created_at
    FROM study_groups
    ORDER BY created_at DESC
    LIMIT ${50}
  `) as StudyGroup[];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Study Groups</h1>
        <Link
          href="/groups/new"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          + New Group
        </Link>
      </div>

      {groups.length === 0 ? (
        <p className="text-slate-500">
          No study groups yet. Be the first to create one!
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <article
              key={group.id}
              className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-900">
                {group.name}
              </h2>
              <span className="mt-1 inline-block rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                {group.subject}
              </span>
              {group.description && (
                <p className="mt-2 text-sm text-slate-600">
                  {group.description}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
