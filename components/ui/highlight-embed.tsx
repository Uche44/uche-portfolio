"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { useTheme } from "next-themes"
import type { Highlight } from "@/lib/data"

declare global {
  interface Window {
    twttr?: {
      widgets: {
        createTweet: (
          id: string,
          el: HTMLElement,
          opts?: Record<string, unknown>,
        ) => Promise<HTMLElement | undefined>
      }
      ready?: (cb: () => void) => void
    }
  }
}

let twitterScript: Promise<void> | null = null
function loadTwitter() {
  if (window.twttr?.widgets) return Promise.resolve()
  if (!twitterScript) {
    twitterScript = new Promise<void>((resolve, reject) => {
      const s = document.createElement("script")
      s.src = "https://platform.twitter.com/widgets.js"
      s.async = true
      s.onload = () => resolve()
      s.onerror = () => {
        twitterScript = null
        reject(new Error("twitter widgets failed to load"))
      }
      document.body.appendChild(s)
    })
  }
  return twitterScript
}

function LinkedInEmbed({ src, title, height }: { src: string; title: string; height: number }) {
  return (
    <iframe
      src={src}
      title={title}
      loading="lazy"
      allowFullScreen
      className="mx-auto block w-full max-w-[504px] rounded-lg border-0 bg-white"
      style={{ height }}
    />
  )
}

function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play ${title}`}
          className="group absolute inset-0 cursor-pointer"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt={title}
            fill
            sizes="(min-width: 1280px) 28vw, (min-width: 768px) 45vw, 100vw"
            className="object-cover"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-black/30 transition-colors group-hover:bg-black/20">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110">
              <Play className="h-7 w-7 fill-current" />
            </span>
          </span>
        </button>
      )}
    </div>
  )
}

function TweetEmbed({ id }: { id: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let cancelled = false
    el.innerHTML = ""
    loadTwitter()
      .then(() =>
        window.twttr?.widgets.createTweet(id, el, {
          theme: resolvedTheme === "dark" ? "dark" : "light",
          align: "center",
          conversation: "none",
          dnt: true,
        }),
      )
      .then((node) => {
        if (!cancelled && !node) setFailed(true)
      })
      .catch(() => !cancelled && setFailed(true))
    return () => {
      cancelled = true
    }
  }, [id, resolvedTheme])

  return (
    <>
      <div ref={ref} className="flex min-h-[160px] justify-center" />
      {failed && (
        <p className="text-center text-sm text-muted-foreground">
          This post couldn&apos;t be loaded. Use the link below to view it.
        </p>
      )}
    </>
  )
}

export function HighlightEmbed({ item }: { item: Highlight }) {
  if (item.type === "linkedin") {
    return <LinkedInEmbed src={item.embed} title={item.title} height={item.height ?? 600} />
  }
  if (item.type === "youtube") return <YouTubeEmbed id={item.embed} title={item.title} />
  return <TweetEmbed id={item.embed} />
}
