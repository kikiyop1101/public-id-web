import type { Metadata } from "next";
import ToolPage from "@/components/tools/ToolPage";
import { DOC_TOOLS } from "@/lib/doc-tools";
import { pageMeta } from "@/lib/seo";

const tool = DOC_TOOLS.statement;

export const metadata: Metadata = pageMeta({
  title: tool.title,
  description: tool.description,
  path: tool.path,
  markdown: true,
  images: [{ url: "/og/tool-statement.png", width: 1200, height: 630, alt: `${tool.name} 만들기 화면` }],
});

export default function Page() {
  return <ToolPage kind="statement" />;
}
