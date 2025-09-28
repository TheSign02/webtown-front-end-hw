import { useState, useRef, useEffect, useCallback } from "react";
import events from "./events.json";

function Timeline({ textDirection }) {
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const containerRef = useRef(null);

  const scrollAmount = useCallback(() => {
    return containerRef.current?.scrollWidth / events.length || 0;
  }, []);

  const updateScrollButtons = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    setCanScrollPrev(container.scrollLeft > 1);
    setCanScrollNext(container.scrollLeft < maxScrollLeft - 1);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener("scroll", updateScrollButtons);
    updateScrollButtons();

    return () => container.removeEventListener("scroll", updateScrollButtons);
  }, []);

  const handleScroll = useCallback(
    (direction) => {
      const container = containerRef.current;
      if (!container) return;

      const scrollDistance =
        direction === "next" ? scrollAmount() : -scrollAmount();
      const canScroll = direction === "next" ? canScrollNext : canScrollPrev;

      if (canScroll) {
        container.scrollBy({ left: scrollDistance, behavior: "smooth" });
      }
    },
    [canScrollNext, canScrollPrev, scrollAmount]
  );

  return (
    <div className="timeline-container">
      <div className="section-title">
        <div className="top" dir={textDirection}>
          <div className="d-flex align-items-center gap-2" dir={textDirection}>
            <div className="financial-sector-line"></div>
            <h1>Financial Sector Development Timeline</h1>
          </div>
          <a href="" className="view-all-a">
            View All
            {textDirection === "rtl" ? (
              <i className="bi-arrow-left m-2"></i>
            ) : (
              <i className="bi-arrow-right m-2"></i>
            )}
          </a>
        </div>
        <div className="down">
          <button
            className="timeline-button"
            disabled={!canScrollPrev}
            onClick={() => handleScroll("prev")}
          >
            <i className="bi-arrow-left m-2"></i>
          </button>
          <button
            className="timeline-button"
            disabled={!canScrollNext}
            onClick={() => handleScroll("next")}
          >
            <i className="bi-arrow-right m-2"></i>
          </button>
        </div>
      </div>

      <div className="timeline-wrapper">
        <div className="timeline" ref={containerRef}>
          {events.map((event, eventIndex) => (
            <div
              className="timeline-card-with-dates"
              key={eventIndex}
              dir={textDirection}
            >
              <div className="timeline-card-with-line">
                <div className="timeline-card">
                  <img src={event.img} alt={event.title} />
                  <h2>{event.title}</h2>
                  <p>{event.desc}</p>
                  <a href={event.link}>
                    View More
                    {textDirection === "rtl" ? (
                      <i className="bi-arrow-left m-2"></i>
                    ) : (
                      <i className="bi-arrow-right m-2"></i>
                    )}
                  </a>
                </div>
                <div className="timeline-line"></div>
              </div>
              <div className="timeline-dates">
                <p className="timeline-date-month">{event.month}</p>
                <p className="timeline-date-year">{event.year}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Timeline;
