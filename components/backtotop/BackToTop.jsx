
import { useState, useEffect } from 'react';
import './backtotop.css';

function BackToTop() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const scrollY = window.scrollY;

      // حساب نسبة السكرول
      const progress =
        scrollableHeight > 0
          ? Math.min((scrollY / scrollableHeight) * 100, 100)
          : 0;

      setScrollProgress(progress);

      // إظهار الزر بعد 300px
      setIsVisible(scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    // تحديث البروجريس عند تحميل الصفحة
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // محيط الدائرة = 2 × π × نصف القطر
  const radius = 44;
  const circumference = 2 * Math.PI * radius;

  // حساب الجزء المتبقي من الدائرة
  const offset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      className={`back-to-top ${isVisible ? 'show' : ''}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      style={{
        '--progress-offset': offset,
      }}
    >
      <svg
        className="progress-ring"
        viewBox="0 0 100 100"
      >
        {/* الدائرة الخلفية */}
        <circle
          className="progress-bg"
          cx="50"
          cy="50"
          r={radius}
        />

        {/* دائرة البروجريس */}
        <circle
          className="progress-value"
          cx="50"
          cy="50"
          r={radius}
        />
      </svg>

      <span className="arrow">
        <i className="fa-solid fa-arrow-up"></i>
      </span>
    </button>
  );
}

export default BackToTop;
