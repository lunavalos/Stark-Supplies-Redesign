import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';
import PageHero from '@/components/PageHero';
import { getBlogPosts } from '@/services/blogService';

export const metadata = {
  title: 'Blog y Noticias Industriales | Stark Supplies',
  description: 'Artículos de ingeniería, maquinados CNC, optimización de suministros y normativas de equipamiento industrial y comercial.',
};

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className="bg-[#070c14] text-white pb-20 sm:pb-28">
      <PageHero
        title={
          <>
            Blog y <span className="text-[#F9B233]">Noticias</span>
          </>
        }
        subtitle="Conocimiento técnico, tendencias de manufactura CNC, suministros industriales y novedades de Stark Supplies."
        imageAlt="Blog Stark Supplies"
      />

      {/* Blog Grid Section */}
      <div className="max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-10 pt-16 sm:pt-24">
        {/* Section Header kicker */}
        <div className="bj-rev mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="text-[11px] font-mono text-[#F9B233] uppercase tracking-[0.2em] mb-2 flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Publicaciones y Artículos Técnicos</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
              Últimas Noticias Industriales
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-400">
            {posts.length} {posts.length === 1 ? 'artículo disponible' : 'artículos disponibles'}
          </div>
        </div>

        {posts.length === 0 ? (
          <div className="bj-rev bg-[#0c1626] border border-white/10 p-12 text-center text-slate-400">
            No hay publicaciones disponibles en este momento. Administra nuevos artículos en el panel de control.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post, idx) => {
              const imageSrc = post.coverImage?.url || post.coverImageUrl || '/images/pexels-optlasers-7254467.webp';
              const dateStr = post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString('es-MX', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })
                : 'Reciente';

              return (
                <article
                  key={post.id || post.slug}
                  className={`bj-rev d${(idx % 3) + 1} group bg-[#0c1626] border border-stark-dark-border hover:border-[#F9B233]/70 transition-all duration-500 flex flex-col justify-between`}
                >
                  <div>
                    {/* Media Thumbnail */}
                    <div className="bj-media relative h-56 overflow-hidden">
                      <Image
                        src={imageSrc}
                        alt={post.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="object-cover brightness-90 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0c1626] via-transparent to-transparent pointer-events-none" />
                      
                      {post.category && (
                        <div className="absolute top-4 left-4 bg-[#1B578E] text-[#F9B233] text-[10px] font-mono font-bold uppercase tracking-wider px-3 py-1 border border-[#F9B233]/30">
                          {post.category}
                        </div>
                      )}
                    </div>

                    {/* Content Container */}
                    <div className="p-6 sm:p-7">
                      <div className="flex items-center gap-4 text-[11px] text-slate-400 mb-3 font-mono">
                        <span className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#F9B233]" />
                          {dateStr}
                        </span>
                        {post.author && (
                          <span className="flex items-center gap-1.5">
                            <User className="w-3.5 h-3.5 text-[#F9B233]" />
                            {post.author}
                          </span>
                        )}
                      </div>

                      <h3 className="text-xl font-black uppercase tracking-tight text-white mb-3 line-clamp-2 group-hover:text-[#F9B233] transition-colors">
                        <Link href={`/blog/${post.slug}`}>
                          {post.title}
                        </Link>
                      </h3>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
                        {post.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-0">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="bj-btn-outline w-full inline-flex items-center justify-between px-5 py-3 bg-transparent border border-white/20 hover:border-[#F9B233] text-white hover:text-[#F9B233] font-bold text-[11px] tracking-[0.14em] uppercase transition-colors"
                    >
                      <span>LEER ARTÍCULO</span>
                      <ArrowRight className="w-3.5 h-3.5 bj-arr text-[#F9B233]" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
