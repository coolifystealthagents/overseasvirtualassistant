import type { Metadata } from "next";

export const defaultSharingImage = {
  url: "/images/remote-onboarding.jpg",
  alt: "Remote onboarding planning",
};

export function withPageSharing(
  metadata: Metadata & { title: string; description: string },
  canonical: string,
): Metadata {
  return {
    ...metadata,
    alternates: { ...metadata.alternates, canonical },
    openGraph: {
      title: metadata.title,
      description: metadata.description,
      type: "website",
      ...metadata.openGraph,
      url: canonical,
      images: metadata.openGraph?.images ?? [defaultSharingImage],
    },
  };
}
