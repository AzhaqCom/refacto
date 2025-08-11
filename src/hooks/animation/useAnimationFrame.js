import { useRef, useEffect, useCallback } from 'react';

export const useAnimationFrame = (callback, duration = 500) => {
    const frameRef = useRef();
    const startTimeRef = useRef();

    const animate = useCallback((timestamp) => {
        if (!startTimeRef.current) {
            startTimeRef.current = timestamp;
        }

        const progress = timestamp - startTimeRef.current;
        const progressRatio = Math.min(progress / duration, 1);

        callback(progressRatio);

        if (progressRatio < 1) {
            frameRef.current = requestAnimationFrame(animate);
        }
    }, [callback, duration]);

    const startAnimation = useCallback(() => {
        startTimeRef.current = null;
        if (frameRef.current) {
            cancelAnimationFrame(frameRef.current);
        }
        frameRef.current = requestAnimationFrame(animate);
    }, [animate]);

    useEffect(() => {
        return () => {
            if (frameRef.current) {
                cancelAnimationFrame(frameRef.current);
            }
        };
    }, []);

    return startAnimation;
};