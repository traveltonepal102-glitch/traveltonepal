import type { ListOrderItem } from "@/components/list-order/listOrder";
import { formatCalendarDate } from "@/utils/formatDateTime";

import { ARTICLE_TOPICS } from "../constants";
import type { ArticleListItem } from "./articleListItem";

/** How the websites order the guides nobody pinned. */
export const GUIDE_USUAL_ORDER = "the newest first";

const topicLabel = (topic: ArticleListItem["topic"]) => ARTICLE_TOPICS.find((item) => item.value === topic)?.label ?? "";

/** The website's published travel guides for "Order on the website", in the usual order: the newest first (the same day: A–Z). */
export const toGuideOrderItems = (articles: readonly ArticleListItem[]): ListOrderItem[] =>
  articles
    .filter((article) => article.status === "published")
    .toSorted((a, b) => (b.publishedOn ?? "").localeCompare(a.publishedOn ?? "") || a.title.localeCompare(b.title))
    .map((article) => ({
      id: article.id,
      name: article.title,
      detail: [article.publishedOn ? formatCalendarDate(article.publishedOn) : "", topicLabel(article.topic)].filter(Boolean).join(" · "),
      cover: article.cover,
      listPosition: article.listPosition,
    }));
