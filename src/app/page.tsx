import { Header } from '@/components/Header';
import { ServiceRequestForm } from '@/components/ServiceRequestForm';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-repair');

  return (
    <div className="min-h-screen w-full">
      <Header />
      <main className="px-4 sm:px-6 pb-24 flex flex-col items-center">
        <div className="w-full max-w-lg mx-auto space-y-8">
          {heroImage && (
            <div className="relative w-full h-40 md:h-48 rounded-lg overflow-hidden shadow-lg">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 md:p-6">
                <h1 className="text-2xl md:text-3xl font-headline font-bold text-white">
                  Need a fix?
                </h1>
                <p className="text-sm text-gray-200">
                  Let's get your device back in shape.
                </p>
              </div>
            </div>
          )}
          <ServiceRequestForm />
        </div>
      </main>
    </div>
  );
}
