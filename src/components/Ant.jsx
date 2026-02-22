import React, { useState, useEffect, useRef } from 'react';
import './Ant.css';

const Ant = () => {
    const [pos, setPos] = useState({ x: 100, y: 100 });
    const [rotation, setRotation] = useState(0);
    const [isBlasting, setIsBlasting] = useState(false);
    const [isDead, setIsDead] = useState(false);

    // Refs for animation loop to access current state without closure issues
    const isBlastingRef = useRef(false);
    const isDeadRef = useRef(false);

    const targetRef = useRef({ x: 100, y: 100 });
    const requestRef = useRef();
    const speed = 2; // Pixels per frame

    const getRandomTarget = () => {
        return {
            x: Math.random() * (window.innerWidth - 100),
            y: Math.random() * (window.innerHeight - 100)
        };
    };

    const updatePosition = () => {
        if (isBlastingRef.current || isDeadRef.current) return;

        setPos((current) => {
            const dx = targetRef.current.x - current.x;
            const dy = targetRef.current.y - current.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < speed) {
                targetRef.current = getRandomTarget();
                const newDx = targetRef.current.x - current.x;
                const newDy = targetRef.current.y - current.y;
                const angle = Math.atan2(newDy, newDx) * (180 / Math.PI);
                setRotation(angle + 90);
                return current;
            }

            const vx = (dx / distance) * speed;
            const vy = (dy / distance) * speed;

            return {
                x: current.x + vx,
                y: current.y + vy
            };
        });

        requestRef.current = requestAnimationFrame(updatePosition);
    };

    const handleBlast = () => {
        if (isBlastingRef.current || isDeadRef.current) return;

        isBlastingRef.current = true;
        setIsBlasting(true);
        cancelAnimationFrame(requestRef.current);

        // Disappear after blast animation (0.5s)
        setTimeout(() => {
            isBlastingRef.current = false;
            setIsBlasting(false);
            isDeadRef.current = true;
            setIsDead(true);

            // Respawn after 2 seconds
            setTimeout(() => {
                const newStartPos = getRandomTarget();
                setPos(newStartPos);
                targetRef.current = getRandomTarget();
                isDeadRef.current = false;
                setIsDead(false);
                requestRef.current = requestAnimationFrame(updatePosition);
            }, 2000);
        }, 500);
    };

    useEffect(() => {
        targetRef.current = getRandomTarget();
        requestRef.current = requestAnimationFrame(updatePosition);
        return () => cancelAnimationFrame(requestRef.current);
    }, []);

    return (
        <div
            className={`ant-container ${isBlasting ? 'blasting' : ''} ${isDead ? 'dead' : ''}`}
            onClick={handleBlast}
            style={{
                transform: isBlasting ? undefined : `translate(${pos.x}px, ${pos.y}px)`,
                '--x': `${pos.x}px`,
                '--y': `${pos.y}px`
            }}
        >
            <div
                className="ant-svg"
                style={{ transform: `rotate(${rotation}deg)` }}
            >
                <svg viewBox="0 0 100 100" fill="#c3e408ff">
                    {/* Ant Body - Abdomen */}
                    <ellipse cx="50" cy="75" rx="15" ry="20" />
                    {/* Ant Body - Thorax */}
                    <ellipse cx="50" cy="45" rx="10" ry="12" />
                    {/* Ant Body - Head */}
                    <circle cx="50" cy="25" r="8" />

                    {/* Antennae */}
                    <path d="M45 20 Q40 10 35 15" fill="none" stroke="#abdf32ff" strokeWidth="2" />
                    <path d="M55 20 Q60 10 65 15" fill="none" stroke="#abdf32ff" strokeWidth="2" />

                    {/* Legs - Left */}
                    <path className="ant-leg" d="M40 40 L20 30" stroke="#abdf32ff" strokeWidth="3" />
                    <path className="ant-leg" d="M40 45 L15 50" stroke="#abdf32ff" strokeWidth="3" />
                    <path className="ant-leg" d="M40 50 L20 70" stroke="#abdf32ff" strokeWidth="3" />

                    {/* Legs - Right */}
                    <path className="ant-leg" d="M60 40 L80 30" stroke="#abdf32ff" strokeWidth="3" />
                    <path className="ant-leg" d="M60 45 L85 50" stroke="#abdf32ff" strokeWidth="3" />
                    <path className="ant-leg" d="M60 50 L80 70" stroke="#abdf32ff" strokeWidth="3" />
                </svg>
            </div>
        </div>
    );
};

export default Ant;
