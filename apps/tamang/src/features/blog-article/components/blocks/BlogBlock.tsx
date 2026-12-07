import { CompareTreks } from "@/features/home/components/CompareTreks";

import { FAQ_ID, QUICK_ANSWER_ID } from "../../blogArticleRows";
import { BLOG_ARTICLE_WORDS } from "../../blogArticleWords";
import type { BlogArticle, BlogBlock as Block } from "../../types";
import { BlogFaq } from "../BlogFaq";
import { BlogCostTable, BlogTable } from "./BlogTableParts";
import { BlogEmbed } from "./BlogEmbed";
import { BlogHtml } from "./BlogHtml";
import { BlogGallery } from "./BlogGallery";
import { BlogFile, BlogImage, BlogMap } from "./BlogMediaParts";
import { BlogMonths } from "./BlogMonths";
import { BlogRichText } from "./BlogRichText";
import { GuideQuote, GuideTip, MeetGuides } from "./BlogPeopleParts";
import { BlogCallout, BlogChecklist, BlogCta, BlogQuote } from "./BlogTextParts";
import { BlogAltitude, BlogDays, BlogTrekCard } from "./BlogTrekParts";
import { BlogVideo } from "./BlogVideo";

const BODY = "flex flex-col gap-4";
/** The article's section headings (design: Article, 26–32px). */
const H2 = "flex items-center gap-4 text-[clamp(26px,3vw,32px)] leading-[1.2]";

/** A section's number before its heading ("01"), in light clay figures (design: Article). */
const SectionNumber = ({ number }: { number?: number }) =>
  number ? <span className="flex-none font-display text-[26px] leading-none font-light text-rust">{String(number).padStart(2, "0")}</span> : null;

/**
 * The short answer on charcoal (design: Article, "The short answer"): the rose label, the guide's text in cream, its
 * list items marked with a short rose line instead of a dot.
 */
const QUICK_TEXT = [
  "flex flex-col gap-3 text-base leading-[1.6] text-on-night",
  "[&_strong]:text-on-night [&_a]:text-rose [&_a:hover]:text-snow",
  "[&_ul]:list-none [&_ul]:gap-2 [&_ul]:pl-0 [&_ul>li]:relative [&_ul>li]:pl-7.5",
  "[&_ul>li]:before:absolute [&_ul>li]:before:top-[0.8em] [&_ul>li]:before:left-0 [&_ul>li]:before:h-px [&_ul>li]:before:w-4.5 [&_ul>li]:before:bg-rose [&_ul>li]:before:content-['']",
].join(" ");

type BlogBlockProps = {
  block: Block;
  blog: BlogArticle;
  /** Its section's number, for a section "In this guide" lists. */
  number?: number;
};

/** One piece of the blog, where the admin put it. */
export const BlogBlock = ({ block, blog, number }: BlogBlockProps) => {
  switch (block.type) {
    case "quick":
      return (
        <section id={QUICK_ANSWER_ID} aria-labelledby="quick-answer-h" className="flex flex-col gap-3 rounded-md bg-night px-6 py-5.5">
          <h2 id="quick-answer-h" className="eyebrow text-xs font-semibold text-rose">
            {BLOG_ARTICLE_WORDS[blog.language].shortAnswer}
          </h2>
          <BlogRichText doc={block.body} title={blog.title} className={QUICK_TEXT} />
        </section>
      );
    case "faq":
      return (
        <section id={FAQ_ID} aria-labelledby="faq-h" className="flex flex-col gap-2">
          <h2 id="faq-h" className={`${H2} pb-2`}>
            {BLOG_ARTICLE_WORDS[blog.language].questions}
          </h2>
          <BlogFaq items={blog.faqs} />
        </section>
      );
    case "paragraph":
      return <BlogRichText doc={block.body} title={blog.title} className={BODY} />;
    case "text":
      return (
        <section id={block.id} aria-labelledby={`${block.id}-h`} className="flex flex-col gap-3">
          <h2 id={`${block.id}-h`} className={H2}>
            <SectionNumber number={number} />
            {block.heading}
          </h2>
          <BlogRichText doc={block.body} title={blog.title} className={BODY} />
        </section>
      );
    case "heading":
      return block.level === "h2" ? (
        <h2 id={block.id} className={H2}>
          <SectionNumber number={number} />
          {block.heading}
        </h2>
      ) : (
        <h3 id={block.id}>{block.heading}</h3>
      );
    case "callout":
      return <BlogCallout tone={block.tone} body={block.body} />;
    case "check":
      return <BlogChecklist heading={block.heading} items={block.items} />;
    case "table":
      return <BlogTable heading={block.heading} header={block.header} rows={block.rows} footer={block.footer} hasRowHeadings={block.hasRowHeadings} />;
    case "html":
      return <BlogHtml html={block.html} />;
    case "months":
      return blog.months ? <BlogMonths heading={block.heading} view={block.view} months={blog.months} /> : null;
    case "cta":
      return <BlogCta heading={block.heading} buttonText={block.buttonText} message={block.message} />;
    case "trek":
      return <BlogTrekCard trek={block.trek} />;
    case "quote":
      return <BlogQuote text={block.text} />;
    case "days":
      return <BlogDays trek={block.trek} days={block.days} />;
    case "altitude":
      return <BlogAltitude heading={block.heading} trek={block.trek} days={block.days} />;
    case "cost":
      return <BlogCostTable heading={block.heading} rows={block.rows} totalLabel={block.totalLabel} total={block.total} />;
    case "compare":
      return <CompareTreks others={block.treks} />;
    case "tip":
      return <GuideTip guide={block.guide} text={block.text} />;
    case "gquote":
      return <GuideQuote guide={block.guide} text={block.text} />;
    case "meet":
      return <MeetGuides heading={block.heading} guides={block.guides} />;
    case "image":
      return <BlogImage image={block.image} caption={block.caption} />;
    case "gallery":
      return <BlogGallery images={block.images} title={blog.title} />;
    case "map":
      return <BlogMap title={block.title} place={block.place} />;
    case "embed":
      return <BlogEmbed url={block.url} service={block.service} height={block.height} title={block.title} caption={block.caption} />;
    case "file":
      return <BlogFile url={block.url} title={block.title} description={block.description} size={block.size} format={block.format} opensInBrowser={block.opensInBrowser} />;
    case "video":
      return <BlogVideo youtubeId={block.youtubeId} title={block.title} />;
  }
};
