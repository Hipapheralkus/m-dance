import { useState, useEffect, useEffectEvent } from 'react';
import BannerVideo from '../components/BannerVideo';
import About from '../components/About';
import YouTubeVideos from '../components/YouTubeVideos';
import GalleryGrid, { Lightbox } from '../components/Gallery';
import AktivniMestoBanner from '../components/AktivniMestoBanner.tsx';
import useScrollLock from '../hooks/useScrollLock';
import type { Direction } from '../types';
import './Home.css';

const generateHomeImages = (count: number): string[] =>
  Array.from({ length: count }, (_, i) => `/images/gallery/image${i + 1}.webp`);

const homeImages = generateHomeImages(38);

const Home = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useScrollLock(selectedImage !== null);

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);

  const navigateImage = (direction: Direction) => {
    if (selectedImage === null) return;
    const newIndex = selectedImage + direction;
    if (newIndex >= 0 && newIndex < homeImages.length) {
      setSelectedImage(newIndex);
    }
  };

  // Effect Event: always sees the latest state, so the listener is added once.
  const onKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (selectedImage === null) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') navigateImage(1);
    if (e.key === 'ArrowLeft') navigateImage(-1);
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => onKeyDown(e);
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="home">
      <title>M-Dance | Taneční škola</title>
      <meta name="description" content="M-Dance — taneční škola pro děti a mládež. Jediné certifikované studio Acrobatic Arts v České republice." />
      <BannerVideo />
      <AktivniMestoBanner />
      <div className="home-container">
        <About />
        <YouTubeVideos />
        <section className="gallery-section" id="gallery">
          <h2 className="section-title">Galerie</h2>
          <GalleryGrid images={homeImages} onImageClick={openLightbox} />
        </section>
      </div>
      <Lightbox
        selectedImage={selectedImage}
        closeLightbox={closeLightbox}
        navigateImage={navigateImage}
        images={homeImages}
      />
    </div>
  );
};

export default Home;
