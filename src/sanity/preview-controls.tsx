"use client";
import { useRouter } from "next/navigation";
import { VisualEditing } from "next-sanity/visual-editing/client-component";
import { perspectiveChangeAction } from "next-sanity/visual-editing/server-actions";

export function PreviewControls() {
  const router = useRouter();
  return (
    <VisualEditing
      onPerspectiveChange={perspectiveChangeAction}
      refresh={async () => {
        router.refresh();
      }}
    />
  );
}
