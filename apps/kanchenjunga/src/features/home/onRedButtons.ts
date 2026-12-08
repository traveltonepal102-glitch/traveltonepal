const BASE = "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-brand px-6 font-semibold no-underline transition-colors";

/** The main button on the red bands (design: the plan band): white with red words, so it stands out from the red. */
export const whiteOnRedButton = `${BASE} bg-white text-rhodo hover:bg-rhodo-tint hover:text-rhodo-deep`;

/** The second button on the red bands: an outline in white. */
export const outlineOnRedButton = `${BASE} border-[1.5px] border-solid border-white text-white hover:bg-white/10 hover:text-white`;
