import { useEffect, useRef } from "react";

export default function Carousel() {
  const trackRef = useRef(null);
  const imagesRef = useRef([]);
  const totalImagesRef = useRef(0);
  const currentIndexRef = useRef(0); // Use ref for current index to avoid re-renders on every tick

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const originalImages = Array.from(track.children);
    totalImagesRef.current = originalImages.length;

    // Clone images for seamless looping
    originalImages.forEach(img => {
      const clone = img.cloneNode(true);
      track.appendChild(clone);
    });

    imagesRef.current = Array.from(track.children); // Update ref with all images

    const smallWidth = 140;
    const gap = 30;
    const activeWidth = 320;
    const containerWidth = 700; // This should match the hero-right width

    const updateCarousel = (transition = true) => {
      let offset = 0;
      for (let i = 0; i < currentIndexRef.current; i++) {
        offset += smallWidth + gap;
      }
      offset -= (containerWidth / 2 - activeWidth / 2);

      if (!transition) {
        track.style.transition = 'none';
      } else {
        track.style.transition = 'transform 0.8s ease-in-out';
      }

      track.style.transform = `translateX(${-offset}px)`;

      imagesRef.current.forEach((img, i) => {
        img.classList.remove('active');
        img.style.filter = 'blur(4px) brightness(0.7)';
        img.style.opacity = '0.6';
        img.style.transform = 'scale(0.8)';
        img.style.width = `${smallWidth}px`;
        img.style.height = '200px';
        img.style.zIndex = '1';
      });

      const activeIndex = currentIndexRef.current % totalImagesRef.current;
      const activeImage = imagesRef.current[activeIndex];
      if (activeImage) {
        activeImage.classList.add('active');
        activeImage.style.filter = 'none';
        activeImage.style.opacity = '1';
        activeImage.style.transform = 'scale(1)';
        activeImage.style.width = `${activeWidth - 70}px`; // Adjusted as per original JS
        activeImage.style.height = '300px';
        activeImage.style.zIndex = '10';
      }

      // Apply styles to prev/next for visual consistency
      const prevIndex = (activeIndex - 1 + imagesRef.current.length) % imagesRef.current.length;
      const prevImage = imagesRef.current[prevIndex];
      if (prevImage) {
        prevImage.style.filter = 'blur(4px) brightness(0.7)';
        prevImage.style.opacity = '0.6';
        prevImage.style.transform = 'scale(0.8)';
        prevImage.style.width = `${smallWidth}px`;
        prevImage.style.height = '200px';
        prevImage.style.zIndex = '5';
      }

      const nextIndex = (activeIndex + 1) % imagesRef.current.length;
      const nextImage = imagesRef.current[nextIndex];
      if (nextImage) {
        nextImage.style.filter = 'blur(4px) brightness(0.7)';
        nextImage.style.opacity = '0.6';
        nextImage.style.transform = 'scale(0.8)';
        nextImage.style.width = `${smallWidth}px`;
        nextImage.style.height = '200px';
        nextImage.style.zIndex = '5';
      }
    };

    updateCarousel();

    const intervalId = setInterval(() => {
      currentIndexRef.current++;
      if (currentIndexRef.current >= totalImagesRef.current) {
        currentIndexRef.current = 0;
        updateCarousel(false); // No transition for reset
        setTimeout(() => {
          if (trackRef.current) {
            trackRef.current.style.transition = 'transform 0.8s ease-in-out';
          }
        }, 50);
      } else {
        updateCarousel(true);
      }
    }, 3000);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="hero-right"> {/* Use hero-right class for styling */}
      <div className="carousel">
        <div className="carousel-track" ref={trackRef}>
          {[1, 2, 3, 4, 5, 6].map(n => (
            <img key={n} src={`../images/metas_${n}.jpg`} alt={`Rice ${n}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
