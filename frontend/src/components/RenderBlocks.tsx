'use client';

import React from 'react';
import Link from 'next/link';
import { RichText } from './RichText';
import { getMediaUrl } from '@/services/blogService';
import { ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react';

interface BlockRendererProps {
  blocks?: any[];
}

export function RenderBlocks({ blocks }: BlockRendererProps) {
  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-12 my-8">
      {blocks.map((block, index) => {
        const { blockType } = block;

        switch (blockType) {
          case 'richText': {
            return (
              <div key={block.id || index} className="rich-text-block">
                <RichText content={block.content} />
              </div>
            );
          }

          case 'imageText': {
            const isRight = block.imagePosition === 'right';
            const imgUrl = getMediaUrl(block.image?.url || block.image);

            return (
              <div
                key={block.id || index}
                className={`grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-6 sm:p-8 bg-[#070e1a] border border-white/10 ${
                  isRight ? 'md:grid-flow-dense' : ''
                }`}
              >
                <div className={`md:col-span-6 ${isRight ? 'md:col-start-7' : ''}`}>
                  {imgUrl && (
                    <div className="relative aspect-video overflow-hidden border border-white/10 shadow-lg">
                      <img
                        src={imgUrl}
                        alt={block.title || 'Imagen de sección'}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
                <div className={`md:col-span-6 ${isRight ? 'md:col-start-1' : ''}`}>
                  {block.title && (
                    <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-4">
                      {block.title}
                    </h3>
                  )}
                  <div className="prose prose-invert">
                    <RichText content={block.text} />
                  </div>
                </div>
              </div>
            );
          }

          case 'cta': {
            return (
              <div
                key={block.id || index}
                className="bg-gradient-to-r from-[#1B578E] to-[#0c1626] border-l-4 border-[#F9B233] p-8 sm:p-10 my-10 shadow-xl"
              >
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mb-3">
                  {block.title}
                </h3>
                {block.description && (
                  <p className="text-sm sm:text-base text-slate-200 mb-6 max-w-2xl leading-relaxed">
                    {block.description}
                  </p>
                )}
                {block.buttonText && (
                  <Link
                    href={block.buttonLink || '/contacto'}
                    className="bj-btn-solid inline-flex items-center gap-2 px-6 py-3.5 bg-[#F9B233] hover:bg-amber-400 text-slate-950 font-bold text-xs tracking-[0.14em] uppercase transition-colors"
                  >
                    <span>{block.buttonText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            );
          }

          case 'features': {
            return (
              <div key={block.id || index} className="my-10">
                {block.title && (
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-[#F9B233] mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#F9B233]"></span>
                    {block.title}
                  </h3>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {block.items?.map((item: any, i: number) => (
                    <div
                      key={item.id || i}
                      className="p-5 bg-[#070e1a] border border-white/10 hover:border-[#F9B233]/40 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#F9B233] flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-bold text-white text-sm uppercase tracking-wide mb-1">
                            {item.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          case 'faq': {
            return (
              <div key={block.id || index} className="my-10 space-y-4">
                {block.title && (
                  <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wider text-white mb-6 flex items-center gap-2">
                    <HelpCircle className="w-5 h-5 text-[#F9B233]" />
                    {block.title}
                  </h3>
                )}
                <div className="space-y-3">
                  {block.items?.map((item: any, i: number) => (
                    <div
                      key={item.id || i}
                      className="p-6 bg-[#070e1a] border border-white/10"
                    >
                      <h4 className="font-bold text-sm sm:text-base text-slate-100 mb-2">
                        {item.question}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          default:
            return null;
        }
      })}
    </div>
  );
}
