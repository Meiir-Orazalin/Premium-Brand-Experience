import { expect, it } from "vitest";
import { sceneVideo } from "../../src/lib/content/video";
it("builds responsive video URLs only for configured delivery identifiers", () => {
  expect(sceneVideo(undefined, "approved/scene")).toBeUndefined();
  expect(sceneVideo("example", "../other")).toBeUndefined();
  expect(sceneVideo("example", "approved/scene")?.mobile).toBe(
    "https://res.cloudinary.com/example/video/upload/f_auto,q_auto,w_768/approved/scene",
  );
});
