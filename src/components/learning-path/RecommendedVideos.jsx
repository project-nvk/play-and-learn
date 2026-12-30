import { ArrowRightIcon, PlayIcon } from '../Icons.jsx'
import { getRecommendedVideos } from '../../data/recommendedVideos.js'

// Displays curated beginner-friendly YouTube videos for a selected course & chapter,
// or a direct YouTube search link fallback if no curated video exists yet.
function RecommendedVideos({ courseId, chapterId, courseTitle, chapterTitle }) {
  const { videos, hasCuratedMatches, searchUrl, searchQuery } =
    getRecommendedVideos({
      courseId,
      chapterId,
      courseTitle,
      chapterTitle,
    })

  return (
    <section
      aria-label="Recommended Videos"
      className="mt-5 rounded-xl border border-border-subtle bg-inset p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-rose-500/35 bg-rose-500/15 text-rose-400">
            <PlayIcon className="ml-0.5 h-3 w-3" />
          </span>
          <h4 className="text-[12px] font-bold tracking-[0.06em] text-slate-100 uppercase">
            Recommended Videos
          </h4>
        </div>

        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-semibold text-secondary transition hover:text-sky-300"
        >
          <span>More on YouTube</span>
          <ArrowRightIcon className="h-3 w-3" />
        </a>
      </div>

      {hasCuratedMatches ? (
        <div className="mt-3 space-y-3">
          {videos.map((video) => (
            <article
              key={video.id}
              className="overflow-hidden rounded-xl border border-border-subtle bg-surface transition hover:border-border-strong"
            >
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch ${video.title} on YouTube`}
                className="group relative block aspect-[16/9] w-full overflow-hidden bg-app"
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-200 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition group-hover:bg-black/15">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/70 text-white shadow-lg transition group-hover:scale-105 group-hover:bg-rose-600">
                    <PlayIcon className="ml-0.5 h-4 w-4" />
                  </span>
                </div>
              </a>

              <div className="p-3">
                <h5 className="line-clamp-2 text-[13px] leading-snug font-semibold text-slate-50">
                  {video.title}
                </h5>
                <p className="mt-1 text-[11.5px] text-slate-400">
                  {video.channel}
                </p>

                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/15 px-3 py-2 text-[12px] font-semibold text-rose-200 transition hover:bg-rose-500/25 hover:text-white"
                >
                  <PlayIcon className="h-3 w-3" />
                  <span>Watch on YouTube</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-border-strong bg-surface p-4 text-center">
          <p className="text-[12.5px] leading-relaxed text-slate-300">
            No curated video is pinned for this chapter yet. Search YouTube for
            beginner-friendly tutorials on this topic:
          </p>
          <a
            href={searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-rose-500/40 bg-rose-500/15 px-3.5 py-2 text-[12px] font-semibold text-rose-200 transition hover:bg-rose-500/25 hover:text-white"
          >
            <PlayIcon className="h-3 w-3" />
            <span>Search &ldquo;{searchQuery}&rdquo;</span>
          </a>
        </div>
      )}
    </section>
  )
}

export default RecommendedVideos
