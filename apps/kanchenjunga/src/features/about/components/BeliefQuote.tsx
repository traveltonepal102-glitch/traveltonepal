type BeliefQuoteProps = { quote: string; isOnDark?: boolean };

/** A belief's line in the company's own words, behind a red bar (design: We listen first, We're honest). Left out when nothing is saved. */
export const BeliefQuote = ({ quote, isOnDark = false }: BeliefQuoteProps) => {
  if (!quote) return null;

  return (
    <blockquote className="mt-2 border-0 border-l-4 border-solid border-rhodo pl-5">
      <p className={`text-2xl leading-[1.4] font-bold ${isOnDark ? "text-white" : "text-charcoal"}`}>{quote}</p>
    </blockquote>
  );
};
