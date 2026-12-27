const BLOCK = "rounded-(--tl-control) bg-(--tl-line)";
const LIGHT = "rounded-(--tl-control) bg-white/20";

/** The Treks page in outline while it loads: the dark top with its search, the filters on the left and four cards. */
export const TrekListSkeleton = () => (
  <div aria-hidden="true" className="motion-safe:animate-pulse">
    <div className="bg-(--tl-band)">
      <div className="wrap flex flex-col gap-4 pt-6 pb-11">
        <div className={`h-5 w-32 ${LIGHT}`} />
        <div className={`h-5 w-48 ${LIGHT}`} />
        <div className={`h-13 w-full max-w-150 ${LIGHT}`} />
        <div className={`h-15 w-full max-w-160 ${LIGHT}`} />
        <div className={`h-8.5 w-full max-w-120 ${LIGHT}`} />
        <div className={`mt-1 h-14 w-full max-w-140 ${LIGHT}`} />
      </div>
    </div>
    <div className="bg-(--tl-page) pt-7 pb-14">
      <div className="wrap gap-7 lg:grid lg:grid-cols-[280px_minmax(0,1fr)]">
        <div className="h-130 rounded-(--tl-radius) border border-solid border-(--tl-line) bg-white max-lg:hidden" />
        <div className="flex flex-col gap-4">
          <div className="flex justify-between gap-3">
            <div className={`h-11 w-36 ${BLOCK}`} />
            <div className={`h-11 w-48 ${BLOCK}`} />
          </div>
          <div className="grid gap-4.5 md:grid-cols-2">
            {[0, 1, 2, 3].map((index) => (
              <div key={index} className="overflow-hidden rounded-(--tl-radius) border border-solid border-(--tl-line) bg-white">
                <div className="aspect-16/10 bg-(--tl-tint)" />
                <div className="flex flex-col gap-3 p-4">
                  <div className={`h-6 w-3/4 ${BLOCK}`} />
                  <div className={`h-16 w-full ${BLOCK}`} />
                  <div className={`h-11 w-full ${BLOCK}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);
