
"use server";

import { revalidatePath } from "next/cache";
import sql from "@/lib/db";
import { getServerUserId } from "@/lib/membership/server-user";
import { resourceSchema } from "@/lib/resource-schema";

export type AddResourceState = {
  errors?: {
    title?: string;
    url?: string;
  };
  message?: string;
  values?: {
    title?: string;
    url?: string;
  };
};

export async function addResource(
  groupId: number,
  _prevState: AddResourceState,
  formData: FormData
): Promise<AddResourceState> {
  const title = formData.get("title")?.toString() ?? "";
  const url = formData.get("url")?.toString() ?? "";

  // Validate the group ID.
  if (!Number.isInteger(groupId) || groupId <= 0) {
    return { message: "Invalid study group." };
  }

  // Validate the submitted fields.
  const result = resourceSchema.safeParse({ title, url });

  if (!result.success) {
    const fieldErrors = result.error.flatten().fieldErrors;

    return {
      errors: {
        title: fieldErrors.title?.[0],
        url: fieldErrors.url?.[0],
      },
      message: "Please correct the highlighted errors.",
      values: { title, url },
    };
  }

  // Identify the authenticated user.
  const userId = await getServerUserId();

  if (!userId) {
    return { message: "You must be signed in to share a resource." };
  }

  // Check that the user owns or belongs to this group.
  const authorizedGroups = await sql`
    SELECT id
    FROM study_groups
    WHERE id = ${groupId}
      AND (
        owner_id = ${userId}
        OR EXISTS (
          SELECT 1
          FROM group_members
          WHERE group_members.group_id = study_groups.id
            AND group_members.user_id = ${userId}
        )
      )
  `;

  if (authorizedGroups.length === 0) {
    return {
      message: "You are not authorized to add resources to this group.",
    };
  }

  // Save the resource.
  try {
    await sql`
      INSERT INTO resources (group_id, uploaded_by, title, url)
      VALUES (${groupId}, ${userId}, ${result.data.title}, ${result.data.url})
    `;

    revalidatePath(`/groups/${groupId}`);

    return {
      message: "Resource added successfully.",
      values: { title: "", url: "" },
    };
  } catch (error) {
    console.error("Failed to add resource:", error);

    return {
      message: "Something went wrong while saving the resource.",
      values: { title, url },
    };
  }
}

export async function deleteResource(
  resourceId: number,
  groupId: number,
  _prevState: AddResourceState,
  _formData: FormData
): Promise<AddResourceState> {
  // Validate the supplied IDs.
  if (
    !Number.isInteger(resourceId) ||
    resourceId <= 0 ||
    !Number.isInteger(groupId) ||
    groupId <= 0
  ) {
    return { message: "Invalid resource or study group." };
  }

  // Identify the authenticated user.
  const userId = await getServerUserId();

  if (!userId) {
    return { message: "You must be signed in to delete a resource." };
  }

  try {
    // Delete only if the user uploaded the resource or owns the group.
    const deletedRows = await sql`
      DELETE FROM resources
      WHERE id = ${resourceId}
        AND group_id = ${groupId}
        AND EXISTS (
          SELECT 1
          FROM study_groups
          WHERE study_groups.id = resources.group_id
            AND (
              study_groups.owner_id = ${userId}
              OR resources.uploaded_by = ${userId}
            )
        )
      RETURNING id
    `;

    if (deletedRows.length === 0) {
      return {
        message: "Resource not found or you are not authorized to delete it.",
      };
    }

    revalidatePath(`/groups/${groupId}`);

    return { message: "Resource deleted successfully." };
  } catch (error) {
    console.error("Failed to delete resource:", error);

    return {
      message: "Something went wrong while deleting the resource.",
    };
  }
}
