import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BackgroundBeamsWithCollision = ({ children, className }) => {
  const containerRef = useRef(null);
  const parentRef = useRef(null);

  const beams = [
    { initialX: 10,   translateX: 10,   duration: 7,  repeatDelay: 3,  delay: 2 },
    { initialX: 600,  translateX: 600,  duration: 3,  repeatDelay: 3,  delay: 4 },
    { initialX: 100,  translateX: 100,  duration: 7,  repeatDelay: 7,  className: "h-6" },
    { initialX: 400,  translateX: 400,  duration: 5,  repeatDelay: 14, delay: 4 },
    { initialX: 800,  translateX: 800,  duration: 11, repeatDelay: 2,  className: "h-20" },
    { initialX: 1000, translateX: 1000, duration: 4,  repeatDelay: 2,  className: "h-12" },
    { initialX: 1200, translateX: 1200, duration: 6,  repeatDelay: 4,  delay: 2, className: "h-6" },
  ];

  return (
    <div
      ref={parentRef}
      className={`relative w-full h-screen bg-white flex items-center justify-center overflow-hidden ${className || ""}`}
    >
      {beams.map((beam, idx) => (
        <CollisionMechanism
          key={idx}
          beamOptions={beam}
          containerRef={containerRef}
          parentRef={parentRef}
        />
      ))}
      {children}
      <div
        ref={containerRef}
        className="absolute bottom-0 bg-white w-full inset-x-0 pointer-events-none"
        style={{
          boxShadow:
            "0 0 24px rgba(34,42,53,0.06),0 1px 1px rgba(0,0,0,0.05),0 0 0 1px rgba(34,42,53,0.04),0 0 4px rgba(34,42,53,0.08),0 16px 68px rgba(47,48,55,0.05),0 1px 0 rgba(255,255,255,0.1) inset",
        }}
      />
    </div>
  );
};

const CollisionMechanism = React.forwardRef(
  ({ parentRef, containerRef, beamOptions = {} }, ref) => {
    const beamRef = useRef(null);
    const [collision, setCollision] = useState({ detected: false, coordinates: null });
    const [beamKey, setBeamKey] = useState(0);
    const [cycleCollisionDetected, setCycleCollisionDetected] = useState(false);

    useEffect(() => {
      const checkCollision = () => {
        if (
          beamRef.current &&
          containerRef.current &&
          parentRef.current &&
          !cycleCollisionDetected
        ) {
          const beamRect = beamRef.current.getBoundingClientRect();
          const containerRect = containerRef.current.getBoundingClientRect();
          const parentRect = parentRef.current.getBoundingClientRect();

          if (beamRect.bottom >= containerRect.top) {
            const x = beamRect.left - parentRect.left + beamRect.width / 2;
            const y = beamRect.bottom - parentRect.top;
            setCollision({ detected: true, coordinates: { x, y } });
            setCycleCollisionDetected(true);
          }
        }
      };
      const interval = setInterval(checkCollision, 50);
      return () => clearInterval(interval);
    }, [cycleCollisionDetected, containerRef, parentRef]);

    useEffect(() => {
      if (collision.detected) {
        setTimeout(() => {
          setCollision({ detected: false, coordinates: null });
          setCycleCollisionDetected(false);
        }, 2000);
        setTimeout(() => setBeamKey((k) => k + 1), 2000);
      }
    }, [collision]);

    return (
      <>
        <motion.div
          key={beamKey}
          ref={beamRef}
          initial={{
            translateY: beamOptions.initialY || "-200px",
            translateX: `${beamOptions.initialX}px`,
            rotate: beamOptions.rotate || 0,
          }}
          animate={{
            translateY: "1800px",
            translateX: `${beamOptions.translateX}px`,
            rotate: beamOptions.rotate || 0,
          }}
          transition={{
            duration: beamOptions.duration || 8,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
            delay: beamOptions.delay || 0,
            repeatDelay: beamOptions.repeatDelay || 0,
          }}
          className={`absolute left-0 top-20 m-auto w-px rounded-full bg-gradient-to-t from-gray-400 via-gray-300 to-transparent ${beamOptions.className || "h-14"}`}
        />
        <AnimatePresence>
          {collision.detected && collision.coordinates && (
            <Explosion
              key={`${collision.coordinates.x}-${collision.coordinates.y}`}
              style={{
                left: `${collision.coordinates.x}px`,
                top: `${collision.coordinates.y}px`,
                transform: "translate(-50%, -50%)",
              }}
            />
          )}
        </AnimatePresence>
      </>
    );
  }
);
CollisionMechanism.displayName = "CollisionMechanism";

const Explosion = (props) => {
  const spans = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    directionX: Math.random() * 80 - 40,
    directionY: Math.random() * -50 - 10,
  }));

  return (
    <div {...props} className="absolute z-50 h-2 w-2">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute -inset-x-10 top-0 m-auto h-2 w-10 rounded-full bg-gradient-to-r from-transparent via-gray-400 to-transparent blur-sm"
      />
      {spans.map((span) => (
        <motion.span
          key={span.id}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: span.directionX, y: span.directionY, opacity: 0 }}
          transition={{ duration: Math.random() * 1.5 + 0.5, ease: "easeOut" }}
          className="absolute h-1 w-1 rounded-full bg-gradient-to-b from-gray-400 to-gray-300"
        />
      ))}
    </div>
  );
};

const Banner = () => (
  <BackgroundBeamsWithCollision>
    <div className="relative z-10 flex flex-col border-b items-center justify-center h-full text-center px-4">
   <motion.h1
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  className="text-3xl md:text-6xl font-bold text-black mb-4 w-[100%] md:w-[80%]"
>
  Përforco Prezencën Tënde Online
</motion.h1>
<motion.p
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="text-lg md:text-2xl text-gray-700 mb-8 max-w-3xl"
>
  Partneri juaj për një prezencë <strong>online</strong> që garanton  
  <strong> rritje të shpejtë</strong> dhe <strong>rezultate të suksesshme</strong>.  
  Filloni sot dhe bëni diferencën!
</motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        <a
          href="#services"
          className="px-8 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-all duration-300 shadow-lg"
        >
          Shiko Shërbimet
        </a>
        <a
          href="#contact"
          className="px-8 py-3 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition-all duration-300 shadow-lg"
        >
          Kontakto Tani
        </a>
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="animate-bounce w-8 h-14 rounded-full border-2 border-black flex justify-center p-1">
          <div className="w-2 h-2 rounded-full bg-black" />
        </div>
      </motion.div>
    </div>
  </BackgroundBeamsWithCollision>
);

export default Banner;
