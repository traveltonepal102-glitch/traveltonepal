/** What the enquiry form checks before it writes the message (design: Home, "Send my enquiry"). */
export type EnquiryErrors = { name?: string; email?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** A name and a real-looking email address; the rest is optional. No errors: the message can be written. */
export const checkEnquiry = ({ name, email }: { name: string; email: string }): EnquiryErrors => ({
  ...(name.trim().length < 2 ? { name: "Please tell us your name." } : {}),
  ...(EMAIL.test(email.trim()) ? {} : { email: "Please check your email, e.g. name@mail.com." }),
});

export const hasErrors = (errors: EnquiryErrors) => Boolean(errors.name || errors.email);
