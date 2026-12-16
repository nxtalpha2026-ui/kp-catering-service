import { getBusinessInfo, getServices, getGallery, getVideos } from '@/lib/db';
import { HomePageClient } from '@/components/HomePageClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function HomePage() {
  const businessInfo = getBusinessInfo();
  const services = getServices();
  const gallery = getGallery();
  const videos = getVideos();

  return (
    <main>
      <HomePageClient
        businessInfo={businessInfo}
        services={services}
        gallery={gallery}
        videos={videos}
      />
    </main>
  );
}
