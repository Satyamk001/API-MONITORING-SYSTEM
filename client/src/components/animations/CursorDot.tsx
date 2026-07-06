import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

function CursorDot() {
  const x = useMotionValue(-20);
  const y = useMotionValue(-20);
  const springX = useSpring(x, { stiffness: 500, damping: 28 });
  const springY = useSpring(y, { stiffness: 500, damping: 28 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      const nextX = event.clientX - 5;
      const nextY = event.clientY - 5;

      document.documentElement.style.setProperty('--cursor-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${event.clientY}px`);
      x.set(nextX);
      y.set(nextY);
      setVisible(
        event.clientX > 0 &&
        event.clientY > 0 &&
        event.clientX < window.innerWidth &&
        event.clientY < window.innerHeight,
      );
    };

    const hide = () => setVisible(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', hide);
    window.addEventListener('mouseout', hide);
    window.addEventListener('blur', hide);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', hide);
      window.removeEventListener('mouseout', hide);
      window.removeEventListener('blur', hide);
    };
  }, [x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 bg-white mix-blend-difference [clip-path:circle(50%)]"
      style={{ x: springX, y: springY, opacity: visible ? 1 : 0 }}
    />
  );
}

export default CursorDot;
