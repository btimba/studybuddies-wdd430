"use client";

import { useActionState } from "react";
import { addResource, type AddResourceState } from "@/lib/actions/resources";

const initialState: AddResourceState = {};

export default function ResourceForm({ groupId }: { groupId: number }) {
  const addResourceWithGroupId = addResource.bind(null, groupId);

  const [state, formAction, pending] = useActionState(
    addResourceWithGroupId,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label
          htmlFor="resource-title"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Resource title
        </label>
        <input
          id="resource-title"
          name="title"
          type="text"
          defaultValue={state.values?.title ?? ""}
          aria-describedby={
            state.errors?.title ? "resource-title-error" : undefined
          }
          aria-invalid={Boolean(state.errors?.title)}
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 outline-none focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600 aria-invalid:border-red-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:aria-invalid:border-red-400"
        />
        {state.errors?.title && (
          <p
            id="resource-title-error"
            className="mt-1 text-sm text-red-700 dark:text-red-400"
          >
            {state.errors.title}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="resource-url"
          className="block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Resource URL
        </label>
        <input
          id="resource-url"
          name="url"
          type="url"
          defaultValue={state.values?.url ?? ""}
          aria-describedby={
            state.errors?.url ? "resource-url-error" : undefined
          }
          aria-invalid={Boolean(state.errors?.url)}
          className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-500 outline-none focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600 aria-invalid:border-red-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:aria-invalid:border-red-400"
        />
        {state.errors?.url && (
          <p
            id="resource-url-error"
            className="mt-1 text-sm text-red-700 dark:text-red-400"
          >
            {state.errors.url}
          </p>
        )}
      </div>

      {state.message && (
        <p role="status" className="text-sm text-slate-700 dark:text-slate-300">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {pending ? "Adding resource..." : "Add resource"}
      </button>
    </form>
  );
}
