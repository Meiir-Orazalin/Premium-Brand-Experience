import { afterEach, expect, it, vi } from "vitest";
import { demoStory } from "../../src/lib/content/fixtures";
const { fetchStory, draftMode, createClient } = vi.hoisted(() => {
  const fetchStory = vi.fn();
  return {
    fetchStory,
    draftMode: vi.fn(async () => ({ isEnabled: false })),
    createClient: vi.fn(() => ({ fetch: fetchStory })),
  };
});
vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  draftMode,
  cookies: async () => ({}),
}));
vi.mock("@sanity/client", () => ({
  createClient,
}));
vi.mock("next-sanity/live", () => ({
  resolvePerspectiveFromCookies: async () => "drafts",
}));
import { repository } from "../../src/lib/content/repository";
afterEach(() => {
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});
it("requires dataset and project for Sanity", () => {
  vi.stubEnv("CONTENT_SOURCE", "sanity");
  vi.stubEnv("SANITY_PROJECT_ID", "");
  expect(() => repository()).toThrow(/SANITY_PROJECT_ID/);
});
it("queries the published singleton and validates the returned fields", async () => {
  vi.stubEnv("CONTENT_SOURCE", "sanity");
  vi.stubEnv("SANITY_PROJECT_ID", "example");
  vi.stubEnv("SANITY_DATASET", "development");
  fetchStory.mockResolvedValueOnce(demoStory).mockResolvedValueOnce({});
  const repo = repository();
  await expect(repo.story()).resolves.toEqual(demoStory);
  expect(fetchStory).toHaveBeenCalledWith(
    expect.stringContaining('_id=="aboutPage"'),
    {},
    expect.objectContaining({
      next: { revalidate: 900, tags: ["aboutPage", "content"] },
    }),
  );
  await expect(repo.story()).rejects.toThrow(/Invalid aboutPage/);
});

it("isolates preview credentials, perspective and cache from published requests", async () => {
  vi.stubEnv("CONTENT_SOURCE", "sanity");
  vi.stubEnv("SANITY_PROJECT_ID", "example");
  vi.stubEnv("SANITY_DATASET", "development");
  vi.stubEnv("SANITY_API_READ_TOKEN", "test-reader");
  fetchStory.mockResolvedValue(demoStory);
  draftMode.mockResolvedValueOnce({ isEnabled: true });
  await repository().story();
  expect(createClient).toHaveBeenLastCalledWith(
    expect.objectContaining({ token: "test-reader", useCdn: false }),
  );
  expect(fetchStory).toHaveBeenLastCalledWith(
    expect.any(String),
    {},
    { cache: "no-store", perspective: "drafts" },
  );
  await repository().story();
  expect(createClient).toHaveBeenLastCalledWith(
    expect.objectContaining({
      token: undefined,
      perspective: "published",
      stega: false,
    }),
  );
  expect(fetchStory).toHaveBeenLastCalledWith(
    expect.any(String),
    {},
    expect.objectContaining({
      perspective: "published",
      next: expect.any(Object),
    }),
  );
});
