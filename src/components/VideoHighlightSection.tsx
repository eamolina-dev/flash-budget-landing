import { useState } from "react";
import { MobileReveal } from "./MobileReveal";

type Props = {
  id?: string;
  thumbnail: string;
  thumbnailAlt?: string;
  eyebrow?: string;
  title?: string;
  videos: { name: string; url: string }[];
  buttonText?: string;
  openInModal?: boolean;
};

export const VideoHighlightSection = ({
  id,
  thumbnail,
  thumbnailAlt = "Video preview",
  eyebrow,
  title,
  videos,
  buttonText = "VER VIDEO COMPLETO",
  openInModal = true,
}: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<
    Props["videos"][number] | null
  >(null);

  // Convierte URLs estándar de YouTube a formato Embed
  const getEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    const videoId = match && match[2].length === 11 ? match[2] : null;
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : url;
  };

  const handleAction = (e: React.MouseEvent) => {
    if (openInModal) {
      e.preventDefault();
      setActiveVideo(null);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setActiveVideo(null);
    setIsModalOpen(false);
  };

  return (
    <>
      <section
        id={id}
        className="w-full relative h-[45vh] min-h-[320px] max-h-[500px] bg-[#0d0d11] my-1 overflow-hidden flex items-center justify-center"
      >
        {/* Imagen de fondo con overlay oscuro */}
        <MobileReveal direction="right" className="absolute inset-0">
          <img
            src={thumbnail}
            alt={thumbnailAlt}
            className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105 hover:scale-100 transition-transform duration-700 ease-out"
          />
        </MobileReveal>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d11] via-transparent to-[#0d0d11] opacity-80" />

        <div
          aria-label="Contenido en video"
          className="video-badge absolute right-5 top-5 z-10 inline-flex items-center gap-2 border border-white/35 bg-[#0d0d11]/60 px-3 py-2 text-[10px] tracking-[0.2em] text-[#f2ece3] backdrop-blur-md md:right-8 md:top-8"
        >
          <svg aria-hidden="true" className="h-3 w-3 fill-current" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          VIDEO
        </div>

        {/* Contenido compacto centrado */}
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto flex flex-col items-center">
          {eyebrow ? (
            <p className="text-xs tracking-[0.34em] uppercase text-[#9f978b] mb-3">
              {eyebrow}
            </p>
          ) : null}

          {title ? (
            <h2 className="font-editorial text-3xl md:text-5xl font-medium text-[#f2ece3] mb-6 leading-tight">
              {title}
            </h2>
          ) : null}

          <a
            href={videos[0].url}
            target={openInModal ? "_self" : "_blank"}
            rel="noopener noreferrer"
            onClick={handleAction}
            className="group inline-flex items-center gap-3 border border-[#d7d1c7] bg-[#0d0d11]/60 backdrop-blur-md px-7 py-3 text-xs tracking-[0.25em] text-[#f2ece3] hover:bg-[#efe7db] hover:text-black transition duration-300"
          >
            <svg
              aria-hidden="true"
              className="w-4 h-4 fill-current transition-transform group-hover:scale-110"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>{buttonText}</span>
          </a>
        </div>
      </section>

      {/* Modal / Lightbox flotante para no redirigir fuera del sitio */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-10"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={title ? `Videos: ${title}` : "Videos disponibles"}
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-[#111115] p-5 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-[#9f978b]">
                  Elegí un video
                </p>
                {title ? (
                  <h3 className="mt-2 font-editorial text-3xl text-[#f2ece3]">
                    {title}
                  </h3>
                ) : null}
              </div>
              <button
                type="button"
                onClick={closeModal}
                className="shrink-0 border border-white/35 px-3 py-2 text-xs tracking-[0.15em] text-[#f2ece3] hover:bg-white/10"
              >
                CERRAR ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {videos.map((video) => (
                <button
                  key={video.url}
                  type="button"
                  aria-pressed={activeVideo?.url === video.url}
                  aria-label={`Reproducir video de ${video.name}`}
                  onClick={() => setActiveVideo(video)}
                  className={`flex aspect-square flex-col items-center justify-center gap-4 border p-4 text-center transition ${
                    activeVideo?.url === video.url
                      ? "border-[#f2ece3] bg-[#2a2723]"
                      : "border-white/25 bg-[#19181a] hover:border-white/60 hover:bg-[#242226]"
                  }`}
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/50 text-[#f2ece3]">
                    <svg
                      aria-hidden="true"
                      className="ml-1 h-5 w-5 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span className="text-sm tracking-[0.15em] text-[#f2ece3]">
                    {video.name}
                  </span>
                </button>
              ))}
            </div>

            {activeVideo ? (
              <div className="mt-6 aspect-video w-full bg-black">
                <iframe
                  src={getEmbedUrl(activeVideo.url)}
                  title={`Video de ${activeVideo.name}`}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : null}
          </div>
        </div>
      )}
    </>
  );
};
