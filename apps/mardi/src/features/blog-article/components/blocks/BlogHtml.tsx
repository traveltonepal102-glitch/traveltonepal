import { CustomHtml } from "@ttn/ui/CustomHtml";

/** The plain elements of the admin's HTML in this website's look (Tailwind resets them). */
const ELEMENTS = [
  "flex flex-col gap-4 overflow-x-auto [&_iframe]:max-w-full",
  "[&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-night [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-night [&_h4]:font-bold [&_h4]:text-night",
  "[&_strong]:font-bold [&_strong]:text-night [&_b]:font-bold [&_em]:italic [&_i]:italic [&_u]:underline [&_s]:line-through [&_mark]:bg-sun-tint",
  "[&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-6 [&_ol]:flex [&_ol]:list-decimal [&_ol]:flex-col [&_ol]:gap-1.5 [&_ol]:pl-6",
  "[&_a]:font-semibold [&_a]:text-forest [&_a]:underline [&_a]:underline-offset-3",
  "[&_blockquote]:border-0 [&_blockquote]:border-l-4 [&_blockquote]:border-solid [&_blockquote]:border-sun [&_blockquote]:pl-4 [&_code]:rounded-xs [&_code]:bg-shade [&_code]:px-1 [&_pre]:overflow-x-auto",
  "[&_table]:w-full [&_table]:border-collapse [&_table]:text-[15px] [&_th]:bg-shade [&_th]:px-3 [&_th]:py-2.5 [&_th]:text-left [&_th]:align-top [&_th]:text-xs [&_th]:font-bold [&_th]:tracking-[0.06em] [&_th]:text-label [&_th]:uppercase [&_td]:border-0 [&_td]:border-t [&_td]:border-solid [&_td]:border-rule-soft [&_td]:px-3 [&_td]:py-2.75 [&_td]:align-top",
  "[&_details]:rounded-[10px] [&_details]:border [&_details]:border-solid [&_details]:border-rule [&_details]:px-4.5 [&_details]:py-3.5 [&_summary]:cursor-pointer [&_summary]:font-bold [&_summary]:text-night",
].join(" ");

/** "Custom HTML" as the admin pasted it; its scripts run once it is on screen (`CustomHtml`). */
export const BlogHtml = ({ html }: { html: string }) => <CustomHtml html={html} className={ELEMENTS} />;
