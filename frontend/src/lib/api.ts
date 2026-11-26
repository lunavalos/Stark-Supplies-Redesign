import { starkData, Service, Partner } from '@/data/starkData';

const PAYLOAD_URL = process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3001';

export async function getServices(): Promise<Service[]> {
  try {
    const res = await fetch(`${PAYLOAD_URL}/api/services?limit=100`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error('Failed to fetch from Payload');
    const data = await res.json();
    if (data.docs && data.docs.length > 0) {
      return data.docs.map((doc: any) => ({
        id: doc.id || doc.slug,
        slug: doc.slug,
        title: doc.title,
        shortTitle: doc.shortTitle || doc.title,
        headline: doc.headline || '',
        excerpt: doc.excerpt || '',
        description: doc.description || '',
        image: doc.imageUrl || '/images/AdobeStock_1113267945.webp',
        icon: doc.icon || 'Cpu',
        order: doc.order || 0,
        features: doc.features?.map((f: any) => f.item) || [],
        materials: doc.materials || [],
      }));
    }
  } catch (err) {
    // Graceful fallback to rich local data
  }
  return starkData.services;
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  const services = await getServices();
  return services.find((s) => s.slug === slug);
}

export async function getPartners(): Promise<Partner[]> {
  try {
    const res = await fetch(`${PAYLOAD_URL}/api/partners?limit=100`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error('Failed to fetch partners');
    const data = await res.json();
    if (data.docs && data.docs.length > 0) {
      return data.docs.map((doc: any) => ({
        name: doc.name,
        logo: doc.logoUrl,
        role: doc.role || '',
        url: doc.websiteUrl || '',
      }));
    }
  } catch (err) {
    // Fallback
  }
  return starkData.partners;
}

export async function submitInquiry(formData: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service?: string;
  message: string;
}) {
  try {
    const res = await fetch(`${PAYLOAD_URL}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    if (!res.ok) throw new Error('Network error');
    return await res.json();
  } catch (err) {
    console.log('Submitted offline/mocked inquiry:', formData);
    return { success: true, message: 'Solicitud recibida correctamente.' };
  }
}

export async function submitNewsletter(email: string) {
  try {
    const res = await fetch(`${PAYLOAD_URL}/api/subscribers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new Error('Network error');
    return await res.json();
  } catch (err) {
    console.log('Submitted offline/mocked newsletter:', email);
    return { success: true, message: 'Suscripción exitosa.' };
  }
}
