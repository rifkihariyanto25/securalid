import Lottie from 'lottie-react';
import animasi from '../animations/Talking Character.json';

export default function Karakter() {
  const diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <div className="pointer-events-none fixed bottom-2 right-2 z-30 w-28 md:w-44" aria-hidden="true">
      <Lottie animationData={animasi} loop={!diam} autoplay={!diam} />
    </div>
  );
}
