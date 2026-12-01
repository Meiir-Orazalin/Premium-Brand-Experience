"use client";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { presentationTool } from "sanity/presentation";
import { NextStudio } from "next-sanity/studio";
import { schemaTypes } from "./schema";
const singletons = ["siteSettings", "homepage", "aboutPage"];
export function Studio({
  projectId,
  dataset,
}: {
  projectId: string;
  dataset: string;
}) {
  const config = defineConfig({
    projectId,
    dataset,
    basePath: "/studio",
    title: "%M% Editorial",
    schema: {
      types: schemaTypes,
      templates: (templates) =>
        templates.filter((t) => !singletons.includes(t.schemaType)),
    },
    plugins: [
      structureTool({
        structure: (S) =>
          S.list()
            .title("Editorial")
            .items([
              ...singletons.map((type) =>
                S.listItem()
                  .id(type)
                  .title(
                    {
                      siteSettings: "Site settings",
                      homepage: "Homepage",
                      aboutPage: "Brand story",
                    }[type] ?? type,
                  )
                  .child(S.document().schemaType(type).documentId(type)),
              ),
              S.divider(),
              ...S.documentTypeListItems().filter(
                (i) => !singletons.includes(i.getId() ?? ""),
              ),
            ]),
      }),
      presentationTool({
        previewUrl: {
          initial: "/ru",
          previewMode: { enable: "/api/draft/enable" },
        },
      }),
    ],
    document: {
      actions: (actions, ctx) =>
        singletons.includes(ctx.schemaType)
          ? actions.filter(
              (a) =>
                !["duplicate", "delete", "unpublish"].includes(a.action ?? ""),
            )
          : actions,
    },
  });
  return <NextStudio config={config} />;
}
