import React from 'react';
import Link from 'next/link';

interface RichTextProps {
  content: any;
  className?: string;
}

export function RichText({ content, className = '' }: RichTextProps) {
  if (!content || !content.root || !Array.isArray(content.root.children)) {
    return null;
  }

  const renderNode = (node: any, index: number): React.ReactNode => {
    if (!node) return null;

    // Text node
    if (node.type === 'text') {
      let textElement: React.ReactNode = node.text;

      // Handle formatting bitmask
      // 1: Bold, 2: Italic, 4: Strikethrough, 8: Underline, 16: Code, 32: Subscript, 64: Superscript
      const format = node.format || 0;
      if (format & 1) textElement = <strong className="font-bold text-white">{textElement}</strong>;
      if (format & 2) textElement = <em className="italic">{textElement}</em>;
      if (format & 4) textElement = <del className="line-through text-slate-400">{textElement}</del>;
      if (format & 8) textElement = <u className="underline underline-offset-4">{textElement}</u>;
      if (format & 16) {
        textElement = (
          <code className="bg-[#070e1a] text-[#F9B233] px-1.5 py-0.5 rounded font-mono text-xs border border-white/10">
            {textElement}
          </code>
        );
      }

      return <React.Fragment key={index}>{textElement}</React.Fragment>;
    }

    const children = Array.isArray(node.children)
      ? node.children.map((child: any, i: number) => renderNode(child, i))
      : null;

    // Element nodes
    switch (node.type) {
      case 'heading': {
        const tag = node.tag || 'h2';
        switch (tag) {
          case 'h1':
            return (
              <h1 key={index} className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white mt-8 mb-4">
                {children}
              </h1>
            );
          case 'h2':
            return (
              <h2 key={index} className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white mt-7 mb-3 text-[#F9B233]">
                {children}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={index} className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white mt-6 mb-3">
                {children}
              </h3>
            );
          case 'h4':
          case 'h5':
          case 'h6':
            return (
              <h4 key={index} className="text-base font-bold uppercase tracking-wider text-slate-200 mt-5 mb-2">
                {children}
              </h4>
            );
          default:
            return (
              <h2 key={index} className="text-xl font-bold text-white mt-6 mb-3">
                {children}
              </h2>
            );
        }
      }

      case 'paragraph': {
        // If paragraph is completely empty, render empty or line break
        if (!children || (Array.isArray(children) && children.length === 0)) {
          return null;
        }
        return (
          <p key={index} className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
            {children}
          </p>
        );
      }

      case 'list': {
        const listTag = node.listType === 'number' ? 'ol' : 'ul';
        const listClass =
          node.listType === 'number'
            ? 'list-decimal list-inside space-y-2 mb-6 text-slate-300 text-sm sm:text-base'
            : 'list-disc list-inside space-y-2 mb-6 text-slate-300 text-sm sm:text-base';

        return React.createElement(listTag, { key: index, className: listClass }, children);
      }

      case 'listitem': {
        return (
          <li key={index} className="leading-relaxed">
            {children}
          </li>
        );
      }

      case 'quote':
      case 'blockquote': {
        return (
          <blockquote
            key={index}
            className="border-l-4 border-[#F9B233] bg-[#070e1a]/60 pl-5 py-3 my-6 italic text-slate-200 text-sm sm:text-base"
          >
            {children}
          </blockquote>
        );
      }

      case 'link': {
        const href = node.fields?.url || node.url || '#';
        const newTab = node.fields?.newTab || node.newTab;
        return (
          <Link
            key={index}
            href={href}
            target={newTab ? '_blank' : undefined}
            rel={newTab ? 'noreferrer noopener' : undefined}
            className="text-[#F9B233] hover:underline underline-offset-4 font-medium transition-colors"
          >
            {children}
          </Link>
        );
      }

      case 'upload': {
        const media = node.value;
        if (!media || !media.url) return null;
        const src = media.url.startsWith('http') ? media.url : `http://localhost:3001${media.url}`;
        return (
          <figure key={index} className="my-8">
            <img
              src={src}
              alt={media.alt || 'Imagen en publicación'}
              className="w-full h-auto object-cover border border-white/10"
            />
            {media.caption && (
              <figcaption className="text-xs text-slate-400 text-center mt-2 font-mono">
                {media.caption}
              </figcaption>
            )}
          </figure>
        );
      }

      default:
        return <div key={index}>{children}</div>;
    }
  };

  return (
    <div className={`prose-stark ${className}`}>
      {content.root.children.map((child: any, idx: number) => renderNode(child, idx))}
    </div>
  );
}
