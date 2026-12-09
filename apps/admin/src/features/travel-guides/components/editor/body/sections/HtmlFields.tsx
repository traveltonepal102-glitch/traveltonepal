import { TextField } from "@/components/ui/TextField";

type HtmlFieldsProps = {
  html: string;
  error?: string;
  onChange: (html: string) => void;
};

/** "Custom HTML": the admin's own markup, as long as it needs to be, saved and shown on the website as pasted. */
export const HtmlFields = ({ html, error, onChange }: HtmlFieldsProps) => (
  <TextField
    name="sectionHtml"
    label="HTML"
    hint="Shown on the website exactly as you paste it: <style>, scripts and frames (a Google map) too. They load before the visitor’s cookie choice, so check the page after you publish. For photos use “Photo”."
    multiline
    rows={10}
    value={html}
    onValueChange={onChange}
    placeholder={"<details>\n  <summary>What does a teahouse room have?</summary>\n  <p>Two beds, a blanket and a shared toilet.</p>\n</details>"}
    error={error}
    inputClassName="font-mono text-caption"
  />
);
