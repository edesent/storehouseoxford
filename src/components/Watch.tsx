import { church } from "@/lib/site";
import { latestVideo, liveNow } from "@/lib/youtube";

const subscribeUrl = `${church.youtube}?sub_confirmation=1`;

function Player({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative aspect-video w-full overflow-hidden border border-navyline/50 bg-night">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
        title={title}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    </div>
  );
}

/**
 * "Watch live" and "latest message" from his intake form. Shows a live player
 * only while they are actually streaming; otherwise the newest upload; and
 * until there is one, an honest invitation to subscribe.
 */
export default async function Watch() {
  const [live, latest] = await Promise.all([liveNow(), latestVideo()]);

  return (
    <section className="border-t border-navyline/50">
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {live ? (
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
            <div data-reveal>
              <p className="eyebrow flex items-center gap-2 text-gold">
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-500" aria-hidden="true" />
                Live now
              </p>
              <h2 className="mt-5 font-display text-4xl leading-tight text-cream sm:text-5xl">
                We’re live. Come in.
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-cream/75">
                Wherever you’re watching from, you’re part of the House today.
              </p>
            </div>
            <div data-reveal>
              <Player id={live} title={`${church.short} — live`} />
            </div>
          </div>
        ) : latest ? (
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-14">
            <div data-reveal>
              <p className="eyebrow text-gold">Latest message</p>
              <h2 className="mt-5 font-display text-3xl leading-tight text-cream sm:text-4xl">
                {latest.title}
              </h2>
              {latest.published && (
                <p className="time mt-3 text-sm text-cream/50">
                  {new Date(latest.published).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    timeZone: "America/New_York",
                  })}
                </p>
              )}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={church.youtube} className="btn btn-gold" rel="noreferrer">
                  More on YouTube
                </a>
                <a href={subscribeUrl} className="btn btn-line" rel="noreferrer">
                  Subscribe for live services
                </a>
              </div>
            </div>
            <div data-reveal>
              <Player id={latest.id} title={latest.title} />
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end" data-reveal>
            <div>
              <p className="eyebrow text-gold">Watch with us</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl leading-tight text-cream">
                Services and messages will stream on our YouTube channel.
              </h2>
              <p className="mt-5 max-w-xl leading-relaxed text-cream/75">
                Subscribe and YouTube will tell you the moment we go live. When there’s a message
                to watch, it will be right here too.
              </p>
            </div>
            <a href={subscribeUrl} className="btn btn-gold" rel="noreferrer">
              Subscribe on YouTube
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
