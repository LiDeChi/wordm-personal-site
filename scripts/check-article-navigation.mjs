import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { getNextArticleInSource } from "../src/data/articleNavigation.ts";

const snapshotPath = fileURLToPath(
  new URL("../src/data/articles.snapshot.json", import.meta.url),
);
const articles = JSON.parse(readFileSync(snapshotPath, "utf8"));
const nextArticle = getNextArticleInSource(
  articles,
  "large-world-agent-system",
);

if (!articles.some((item) => item?.id === "large-world-agent-system")) {
  throw new Error("文章快照缺少 large-world-agent-system");
}

if (nextArticle?.id !== "reward-functions-01") {
  throw new Error(
    `大世界 Agent System 的下一篇长文应为 reward-functions-01，实际为 ${nextArticle?.id ?? "null"}`,
  );
}

console.log(
  `文章导航检查通过：共 ${articles.length} 篇，大世界中的 Agent System 下一篇长文为奖励函数`,
);
