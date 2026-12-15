
import { useEffect, useRef } from 'react';
import './customcurser.css';

function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    // إحداثيات الماوس الحالية
    let mouseX = 0;
    let mouseY = 0;

    // إحداثيات الدائرة المتحركة
    let cursorX = 0;
    let cursorY = 0;

    let animationFrame;

    const cursor = cursorRef.current;
    const dot = dotRef.current;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // النقطة تتبع الماوس مباشرة
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;

      // إظهار الكيرسر
      cursor.classList.add('cursor-visible');
    };

    const handleMouseOver = (e) => {
      // تكبير الدائرة عند الوقوف على العناصر التفاعلية
      if (
        e.target.closest(
          'a, button, input, textarea, select, [data-cursor-hover]'
        )
      ) {
        cursor.classList.add('cursor-hover');
      } else {
        cursor.classList.remove('cursor-hover');
      }
    };

    const handleMouseLeave = () => {
      cursor.classList.remove('cursor-visible');
      dot.classList.remove('cursor-visible');
    };

    const handleMouseEnter = () => {
      cursor.classList.add('cursor-visible');
      dot.classList.add('cursor-visible');
    };

    // حركة الدائرة بسلاسة
    const animateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.15;
      cursorY += (mouseY - cursorY) * 0.15;

      cursor.style.transform =
        `translate3d(${cursorX}px, ${cursorY}px, 0)`;

      animationFrame = requestAnimationFrame(animateCursor);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    animateCursor();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);

      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <div className="custom-cursor" ref={cursorRef}>
        <div className="cursor-circle"></div>
      </div>

      <div className="custom-cursor-dot" ref={dotRef}></div>
    </>
  );
}

export default CustomCursor;
