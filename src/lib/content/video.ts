// Cloudinary delivery IDs are supplied by the editor after footage is approved.
export const videoId = /^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/;
export function sceneVideo(
  cloud: string | undefined,
  id: string | null | undefined,
) {
  if (!cloud || !/^[a-z0-9-]+$/.test(cloud) || !id || !videoId.test(id))
    return undefined;
  const delivery = (width: number) =>
    `https://res.cloudinary.com/${cloud}/video/upload/f_auto,q_auto,w_${width}/${id}`;
  return { mobile: delivery(768), desktop: delivery(1440) };
}
