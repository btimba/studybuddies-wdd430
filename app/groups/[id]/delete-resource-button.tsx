"use client";

import { useActionState } from "react";
import { deleteResource, type AddResourceState } from "@/lib/actions/resources";

const initialState: AddResourceState = {};

export default function DeleteResourceButton({
  resourceId,
  groupId,
}: {
  resourceId: number;
  groupId: number;
}) {
  const deleteResourceWithIds = deleteResource.bind(null, resourceId, groupId);

  const [state, formAction, pending] = useActionState(
    deleteResourceWithIds,
    initialState,
  );

  return (
    <div className="space-y-2">
      <form action={formAction}>
        <button
          type="submit"
          disabled={pending}
          className="rounded-sm text-sm font-medium text-red-700 hover:text-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:opacity-50 dark:text-red-400 dark:hover:text-red-300 dark:focus-visible:outline-red-400"
        >
          {pending ? "Deleting..." : "Delete"}
        </button>
      </form>

      {state.message && (
        <p role="status" className="text-sm text-slate-600 dark:text-slate-300">
          {state.message}
        </p>
      )}
    </div>
  );
}
