import { withPageSharing } from "../lib/page-metadata";
import { BlogListing } from "./blog-listing";
export const metadata = withPageSharing({
  title: "Blog",
  description: "Guides for planning Philippines-based staffing.",
  alternates: { canonical: "/blog" },
}, "/blog");
export default function Blog() {
  return <BlogListing />;
}
