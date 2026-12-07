import { FaqRows } from "@/components/shared/FaqRows";
import { RichText } from "@/components/shared/RichText";
import { CompareTreks } from "@/features/home/components/CompareTreks";

import { FAQ_ID, QUICK_ANSWER_ID } from "../../blogArticleRows";
import { BLOG_ARTICLE_WORDS } from "../../blogArticleWords";
import type { BlogArticle, BlogBlock as Block } from "../../types";
import { BlogCostTable, BlogTable } from "./BlogTableParts";
import { BlogEmbed } from "./BlogEmbed";
import { BlogHtml } from "./BlogHtml";
import { BlogGallery } from "./BlogGallery";
import { BlogFile, BlogImage, BlogMap } from "./BlogMediaParts";
import { BlogMonths } from "./BlogMonths";
import { GuideQuote, GuideTip, MeetGuides } from "./BlogPeopleParts";
import { BlogCallout, BlogChecklist, BlogCta, BlogQuote } from "./BlogTextParts";
import { BlogTrekCard } from "./BlogTrekCard";
import { BlogAltitude, BlogDays } from "./BlogTrekParts";
import { BlogVideo } from "./BlogVideo";

const BODY = "flex flex-col gap-4";
/** The article's own headings (design: `.prose h2`, Mukta 24px, 36px above), stopping clear of the top when jumped to. */
const H2 = "scroll-mt-6";
/** A headed part of the article: 36px above its heading (the reading text's 16px gap plus this). */
const SECTION = "flex scroll-mt-6 flex-col gap-4 pt-5";

/** One piece of the blog, where the admin put it. */
export const BlogBlock = ({ block, blog }: { block: Block; blog: BlogArticle }) => {
  switch (block.type) {
    case "quick":
      return (
        <section id={QUICK_ANSWER_ID} aria-labelledby="quick-answer-h" className="flex scroll-mt-6 flex-col gap-1.5 rounded-[10px] border-0 border-l-4 border-solid border-forest bg-tint px-5 py-4.5">
          <h2 id="quick-answer-h" className="eyebrow text-forest">
            {BLOG_ARTICLE_WORDS[blog.language].quickAnswer}
          </h2>
          <RichText doc={block.body} className="flex flex-col gap-3" />
        </section>
      );
    case "faq":
      return (
        <section id={FAQ_ID} aria-labelledby="faq-h" className={SECTION}>
          <h2 id="faq-h" className={H2}>
            {BLOG_ARTICLE_WORDS[blog.language].questions}
          </h2>
          <FaqRows items={blog.faqs} />
        </section>
      );
    case "paragraph":
      return <RichText doc={block.body} className={BODY} />;
    case "text":
      return (
        <section id={block.id} aria-labelledby={`${block.id}-h`} className={SECTION}>
          <h2 id={`${block.id}-h`} className={H2}>
            {block.heading}
          </h2>
          <RichText doc={block.body} className={BODY} />
        </section>
      );
    case "heading":
      return block.level === "h2" ? (
        <h2 id={block.id} className={`${H2} pt-5`}>
          {block.heading}
        </h2>
      ) : (
        <h3 id={block.id} className="scroll-mt-6 pt-2 text-xl">
          {block.heading}
        </h3>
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
      return <BlogTrekCard trek={block.trek} layout="inline" />;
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
