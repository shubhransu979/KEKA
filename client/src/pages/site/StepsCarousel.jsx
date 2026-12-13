import { useEffect, useState } from 'react';

// One step at a time. Advances on its own unless hovered, focused or the visitor prefers reduced motion.
export default function StepsCarousel({ steps }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i) => setIndex((i + steps.length) % steps.length);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % steps.length), 4000);
    return () => clearTimeout(timer);
  }, [index, paused, steps.length]);

  return (
    <section
      className="site-carousel"
      aria-roledescription="carousel"
      aria-label="How it works"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <button type="button" className="site-carousel-arrow" aria-label="Previous step" onClick={() => go(index - 1)}>‹</button>
      <div className="site-carousel-window">
        <div className="site-carousel-track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {steps.map(([title, text], i) => (
            <div key={title} className="site-carousel-slide" aria-hidden={i !== index}>
              <h2>{title}</h2>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <button type="button" className="site-carousel-arrow" aria-label="Next step" onClick={() => go(index + 1)}>›</button>
      <div className="site-carousel-dots">
        {steps.map(([title], i) => (
          <button key={title} type="button" aria-label={`Show step ${i + 1}: ${title}`} aria-current={i === index} onClick={() => go(i)} />
        ))}
      </div>
    </section>
  );
}
