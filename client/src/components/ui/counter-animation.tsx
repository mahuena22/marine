import { useEffect, useState, useRef } from "react";

interface CounterAnimationProps {
  target: number;
  suffix?: string;
  className?: string;
  duration?: number;
}

export default function CounterAnimation({ 
  target, 
  suffix = "", 
  className = "", 
  duration = 2000 
}: CounterAnimationProps) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        setCount(Math.floor(current));
        requestAnimationFrame(updateCounter);
      } else {
        setCount(target);
      }
    };

    updateCounter();
  }, [isVisible, target, duration]);

  return (
    <div 
      ref={elementRef} 
      className={`counter-animate ${className}`}
    >
      {count}{suffix}
    </div>
  );
}
