import { useInView } from 'framer-motion';
import { useRef } from 'react';
import CountUp from 'react-countup';

const StatCounter = ({ end, suffix = '', label, caption }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    // Custom easing function - easeOutExpo
    const easeOutExpo = (t, b, c, d) => {
        return c * (-Math.pow(2, -10 * t / d) + 1) + b;
    };

    return (
        <div ref={ref} className="flex flex-col items-center text-center">
            <span className="text-4xl md:text-5xl font-black text-primary mb-2">
                {isInView ? (
                    <CountUp
                        start={0}
                        end={end}
                        suffix={suffix}
                        duration={2}
                        decimals={suffix === 'x' ? 1 : 0}
                        useEasing={true}
                        easingFn={easeOutExpo}
                    />
                ) : (
                    '0' + suffix
                )}
            </span>
            <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">
                {label}
            </span>
            {caption && (
                <span className="text-xs text-slate-500 mt-1 italic">{caption}</span>
            )}
        </div>
    );
};

export default StatCounter;
