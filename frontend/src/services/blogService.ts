export interface BlogPost {
  id: string | number;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl?: string;
  coverImage?: {
    url?: string;
    alt?: string;
  };
  category?: string;
  author?: string;
  publishedAt?: string;
  layout?: any[];
  content?: any;
  createdAt: string;
  updatedAt: string;
}

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';

export function getMediaUrl(url?: string | null): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  return `${BACKEND_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export function formatPost(doc: any): BlogPost {
  let coverUrl = '';
  if (doc.coverImage?.url) {
    coverUrl = getMediaUrl(doc.coverImage.url);
  } else if (doc.coverImageUrl) {
    coverUrl = getMediaUrl(doc.coverImageUrl);
  }

  // Si category es un objeto con relación { id, title, slug }, extraer title
  let categoryName = '';
  if (typeof doc.category === 'object' && doc.category?.title) {
    categoryName = doc.category.title;
  } else if (typeof doc.category === 'string') {
    categoryName = doc.category;
  }

  return {
    ...doc,
    category: categoryName || undefined,
    coverImageUrl: coverUrl || undefined,
    coverImage: doc.coverImage
      ? {
          ...doc.coverImage,
          url: coverUrl || doc.coverImage.url,
        }
      : undefined,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/posts?depth=1&sort=-publishedAt&limit=100`, {
      cache: 'no-store',
    });
    if (!res.ok) {
      console.warn('Failed to fetch posts from backend HTTP status:', res.status);
      return [];
    }
    const data = await res.json();
    if (!Array.isArray(data.docs)) return [];
    return data.docs.map(formatPost);
  } catch (error) {
    console.warn('Backend connection error for posts:', error);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${BACKEND_URL}/api/posts?where[slug][equals]=${encodeURIComponent(slug)}&depth=1`, {
      cache: 'no-store',
    });
    if (res.ok) {
      const data = await res.json();
      if (data.docs && data.docs.length > 0) {
        return formatPost(data.docs[0]);
      }
    }
  } catch (error) {
    console.warn(`Error fetching post by slug ${slug}:`, error);
  }

  return null;
}
