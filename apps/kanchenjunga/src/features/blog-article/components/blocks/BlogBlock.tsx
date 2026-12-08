import { FaqList } from "@/components/shared/FaqList";
import { RichText } from "@/components/shared/RichText";
import { TrailIcon } from "@/components/ui/TrailIcon";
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
import { BlogAltitude, BlogDays, BlogTrekCard } from "./BlogTrekParts";
import { BlogVideo } from "./BlogVideo";

const BODY = "flex flex-col gap-4.5";
const H2 = "text-[26px]! leading-[1.2]! md:text-[32px]!";

/** One piece of the blog, where the admin put it. */
export const BlogBlock = ({ block, blog }: { block: Block; blog: BlogArticle }) => {
  switch (block.type) {
    case "quick":
      return (
        <section id={QUICK_ANSWER_ID} aria-labelledby="quick-answer-h" className="flex flex-col gap-2.5 rounded-lg border-0 border-l-4 border-solid border-rhodo bg-rhodo-tint px-6 py-6 md:px-7">
          <h2 id="quick-answer-h" className="flex items-center gap-2.5 text-sm! leading-5! tracking-[0.18em] text-rhodo-deep! uppercase">
            <TrailIcon name="star" size={20} />
            {BLOG_ARTICLE_WORDS[blog.language].quickAnswer}
          </h2>
          <RichText doc={block.body} className="flex flex-col gap-3 text-lg leading-[1.7] text-charcoal" />
        </section>
      );
    case "faq":
      return (
        <section id={FAQ_ID} aria-labelledby="faq-h" className="flex flex-col gap-4 pt-4">
          <h2 id="faq-h" className={H2}>
            {BLOG_ARTICLE_WORDS[blog.language].questions}
          </h2>
          <FaqList items={blog.faqs} />
        </section>
      );
    case "paragraph":
      return <RichText doc={block.body} className={`${BODY} text-xl leading-[1.75] text-charcoal max-sm:text-lg`} />;
    case "text":
      return (
        <section id={block.id} aria-labelledby={`${block.id}-h`} className="flex flex-col gap-4 pt-4">
          <h2 id={`${block.id}-h`} className={H2}>
            {block.heading}
          </h2>
          <RichText doc={block.body} className={BODY} />
        </section>
      );
    case "heading":
      return block.level === "h2" ? (
        <h2 id={block.id} className={`${H2} pt-4`}>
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
