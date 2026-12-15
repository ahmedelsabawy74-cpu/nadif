
import { useEffect, useState } from 'react';
import './preloader.css';

function Preloader() {

  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 1800;

    let animationFrame;

    const updateProgress = (currentTime) => {
      const elapsed = currentTime - startTime;

      // حركة تحميل ناعمة من 0 إلى 100
      const percentage = Math.min(elapsed / duration, 1);

      setProgress(Math.floor(percentage * 100));

      if (percentage < 1) {
        animationFrame = requestAnimationFrame(updateProgress);
      } else {
        // وقت بسيط لظهور 100%
        setTimeout(() => {
          setIsFinished(true);
        }, 350);
      }
    };

    animationFrame = requestAnimationFrame(updateProgress);

    return () => {
      cancelAnimationFrame(animationFrame);
    };
  }, []);

    useEffect(() => {
    if (isFinished) {
      document.dispatchEvent(
        new Event('nadifPreloaderFinished')
      );
    }
  }, [isFinished]);


  return (
    <div
      className={`nadif-preloader ${
        isFinished ? 'preloader-exit' : ''
      }`}
    >
      <div className="preloader-main">

        {/* Logo */}
        <div className="nadif-loader-logo">

            <img src="/public/images/nadif-logo-white.png" alt="" />

        </div>

        {/* Animated Circle */}
        <div className="cleaning-loader">

          <div className="loader-orbit orbit-one"></div>
          <div className="loader-orbit orbit-two"></div>

          <div className="loader-center">
            <span className="loader-center-drop"></span>
          </div>

        </div>

        {/* Text */}
        <div className="loader-caption">
          <span>A FRESH START</span>
          <span>FOR EVERY ROOM</span>
        </div>

        {/* Progress */}
        <div className="nadif-progress">

          <div className="nadif-progress-track">
            <div
              className="nadif-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="nadif-progress-info">
            <span>PREPARING YOUR EXPERIENCE</span>
            <span>{String(progress).padStart(2, '0')}%</span>
          </div>

        </div>

      </div>

      {/* Footer */}
      <div className="nadif-loader-footer">
        <span>PURE CLEANING</span>
        <span>© NADIF</span>
      </div>

    </div>
  );
}

export default Preloader;
