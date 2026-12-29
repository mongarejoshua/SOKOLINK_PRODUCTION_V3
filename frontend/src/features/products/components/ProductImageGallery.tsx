import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import type { ProductImage } from '../types';

interface ProductImageGalleryProps {
  images: readonly ProductImage[];
  productName: string;
}

export function ProductImageGallery({
  images,
  productName,
}: ProductImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const image = images[activeIndex];

  useEffect(() => {
    if (viewerOpen) closeRef.current?.focus();
  }, [viewerOpen]);

  function closeViewer() {
    setViewerOpen(false);
    triggerRef.current?.focus();
  }

  function showPrevious() {
    if (!images.length) return;
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  }

  function showNext() {
    if (!images.length) return;
    setActiveIndex((index) => (index + 1) % images.length);
  }

  function handleViewerKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') closeViewer();
    if (event.key === 'ArrowLeft') showPrevious();
    if (event.key === 'ArrowRight') showNext();
  }

  if (!image) {
    return (
      <div
        className="sl-product-image-placeholder"
        role="img"
        aria-label={`No product image available for ${productName}`}
      >
        <i className="bi bi-box-seam" aria-hidden="true" />
        <span>Image unavailable</span>
      </div>
    );
  }

  return (
    <>
      <div className="sl-product-gallery">
        <button
          ref={triggerRef}
          type="button"
          className="sl-product-main-image"
          aria-label="Enlarge product image"
          onClick={() => setViewerOpen(true)}
        >
          <img src={image.url} alt={image.alternativeText || productName} />
        </button>
        {images.length > 1 && (
          <div className="sl-product-gallery-controls">
            <button
              type="button"
              className="btn btn-light"
              aria-label="Previous image"
              onClick={showPrevious}
            >
              <i className="bi bi-chevron-left" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="btn btn-light"
              aria-label="Next image"
              onClick={showNext}
            >
              <i className="bi bi-chevron-right" aria-hidden="true" />
            </button>
          </div>
        )}
        {images.length > 1 && (
          <div className="sl-product-thumbnails" aria-label="Product images">
            {images.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={index === activeIndex ? 'active' : ''}
                aria-label={`View image ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
              >
                <img src={item.url} alt="" loading="lazy" />
              </button>
            ))}
          </div>
        )}
      </div>
      {viewerOpen && (
        <div
          className="sl-image-viewer"
          role="dialog"
          aria-modal="true"
          aria-label={`Enlarged image of ${productName}`}
          onKeyDown={handleViewerKeyDown}
        >
          <button
            ref={closeRef}
            type="button"
            className="btn btn-light sl-image-viewer-close"
            aria-label="Close enlarged image"
            onClick={closeViewer}
          >
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="btn btn-light sl-image-viewer-prev"
            aria-label="Previous image"
            onClick={showPrevious}
          >
            <i className="bi bi-chevron-left" aria-hidden="true" />
          </button>
          <img src={image.url} alt={image.alternativeText || productName} />
          <button
            type="button"
            className="btn btn-light sl-image-viewer-next"
            aria-label="Next image"
            onClick={showNext}
          >
            <i className="bi bi-chevron-right" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
