'use client';

import React from 'react';
import Link from 'next/link';
import { useLivePreview } from '@payloadcms/live-preview-react';
import { BlogPost } from '@/services/blogService';
import PageHero from '@/components/PageHero';
import { RichText } from '@/components/RichText';
import { RenderBlocks } from '@/components/RenderBlocks';
import { ArrowLeft, Calendar, User } from 'lucide-react';

interface BlogPostClientProps {
  initialPost: BlogPost;
  otherPosts: BlogPost[];
}

export function BlogPostClient({ initialPost, otherPosts }: BlogPostClientProps) {
  const { data: post } = useLivePreview<BlogPost>({
    initialData: initialPost,
    serverURL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001',
    depth: 1,
  });

  const currentPost = post || initialPost;

  const imageSrc =
    currentPost.coverImage?.url ||
    currentPost.coverImageUrl ||
    '/images/pexels-optlasers-7254467.webp';

  const dateStr = currentPost.publishedAt
    ? new Date(currentPost.publishedAt).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Fecha reciente';

  return (
    <div className="bg-[#070c14] text-white pb-20 sm:pb-28">
      <PageHero
        title={currentPost.title}
        subtitle={currentPost.excerpt}
        image={imageSrc}
        imageAlt={currentPost.title}
      />

      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-16 pb-16">
        <Link
          href="/blog"
          className="bj-rev inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 hover:text-[#F9B233] transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Volver al Blog</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Main Article Body (8 cols) */}
          <main className="lg:col-span-8">
            <div className="bj-rev bg-[#0c1626] border border-stark-dark-border p-7 sm:p-12 mb-12">
              {/* Meta bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-8 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#F9B233]" />
                    {dateStr}
                  </span>
                  {currentPost.author && (
                    <span className="flex items-center gap-1.5">
                      <User className="w-4 h-4 text-[#F9B233]" />
                      {currentPost.author}
                    </span>
                  )}
                </div>

                {currentPost.category && (
                  <span className="px-3 py-1 bg-[#1B578E] text-[#F9B233] text-[10px] uppercase font-bold tracking-wider border border-[#F9B233]/30">
                    {currentPost.category}
                  </span>
                )}
              </div>

              {/* Excerpt callout */}
              {currentPost.excerpt && (
                <div className="border-l-4 border-[#F9B233] bg-[#070e1a] p-5 sm:p-6 mb-8 text-sm sm:text-base text-slate-200 font-medium leading-relaxed">
                  {currentPost.excerpt}
                </div>
              )}

              {/* Dynamic Blocks Rendering (if any) */}
              {currentPost.layout && currentPost.layout.length > 0 && (
                <RenderBlocks blocks={currentPost.layout} />
              )}

              {/* Classic RichText (if present and no layout or complementary) */}
              {currentPost.content && (
                <div className="prose prose-invert max-w-none text-slate-300">
                  <RichText content={currentPost.content} />
                </div>
              )}

              {/* Article Footer */}
              <div className="border-t border-white/10 pt-8 mt-12 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                  <span>Stark Supplies • Saltillo, Coahuila</span>
                </div>
                <Link
                  href="/contacto"
                  className="bj-btn-solid inline-flex items-center gap-2 px-6 py-3 bg-[#F9B233] hover:bg-amber-400 text-slate-950 font-bold text-[11px] tracking-[0.12em] uppercase transition-colors"
                >
                  <span>CONTACTAR A PLANTA</span>
                  <span className="bj-arr">→</span>
                </Link>
              </div>
            </div>
          </main>

          {/* Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bj-rev d1 bg-[#1B578E] text-white p-7 sm:p-9">
              <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-3">
                ¿Requieres una <span className="text-[#F9B233]">Solución</span> Técnica?
              </h3>
              <p className="text-xs sm:text-sm text-white/85 mb-6 leading-relaxed">
                Fabricamos piezas de alta precisión y suministramos equipos para la industria y el comercio.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href="/contacto"
                  className="bj-btn-solid inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F9B233] hover:bg-amber-400 text-slate-950 font-bold text-[11px] tracking-[0.12em] uppercase transition-colors"
                >
                  <span>SOLICITAR COTIZACIÓN</span>
                  <span className="bj-arr">→</span>
                </Link>
                <a
                  href="https://wa.me/528441003527"
                  target="_blank"
                  rel="noreferrer"
                  className="bj-btn-outline inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-transparent border border-white/60 text-white font-bold text-[11px] tracking-[0.12em] uppercase transition-colors"
                >
                  <span>WHATSAPP DIRECTO</span>
                  <span className="bj-arr">→</span>
                </a>
              </div>
            </div>

            {otherPosts.length > 0 && (
              <div className="bj-rev d2 bg-[#0c1626] border border-stark-dark-border p-7">
                <div className="text-xs font-mono text-[#F9B233] tracking-[0.2em] uppercase mb-5">
                  Otros Artículos
                </div>
                <div className="space-y-4">
                  {otherPosts.map((other) => {
                    const otherDate = other.publishedAt
                      ? new Date(other.publishedAt).toLocaleDateString('es-MX', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })
                      : 'Reciente';

                    return (
                      <Link
                        key={other.slug}
                        href={`/blog/${other.slug}`}
                        className="group block p-4 bg-[#070e1a] hover:bg-[#1B578E]/30 border border-white/10 hover:border-[#F9B233]/60 transition-colors"
                      >
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 group-hover:text-[#F9B233] transition-colors line-clamp-2 mb-2">
                          {other.title}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-400">
                          {otherDate}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
