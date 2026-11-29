import { useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { useOSStore } from '../../store/osStore';
import { User, ArrowRight, Sparkles } from 'lucide-react';
import { db } from '../../firebase';
import { doc, setDoc, increment, getDoc } from 'firebase/firestore';

export function LoginScreen() {
  const { login, openWindow } = useOSStore();
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  
  // Mouse parallax effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth spring animation for parallax
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });
  
  // Transform mouse position to rotation and translation
  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);
  const translateX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const translateY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Normalize mouse position to -0.5 to 0.5
      mouseX.set((clientX / innerWidth) - 0.5);
      mouseY.set((clientY / innerHeight) - 0.5);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const incrementVisitorCount = async () => {
    try {
      const statsRef = doc(db, 'stats', 'visitors');
      const statsDoc = await getDoc(statsRef);
      if (!statsDoc.exists()) {
        await setDoc(statsRef, { count: 1 });
      } else {
        await setDoc(statsRef, { count: increment(1) }, { merge: true });
      }
    } catch (err) {
      console.error("Failed to increment visitor count", err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Name is required to login');
      return;
    }
    
    const trimmedName = name.trim();

    // Check for secret admin password
    if (trimmedName === 'itzsahil') {
      login('Admin');
      openWindow('admin', 'Admin');
      return;
    }

    if (trimmedName.includes(' ')) {
      setError('Please enter a single word without spaces');
      return;
    }

    if (/[0-9]/.test(trimmedName)) {
      setError('Numbers are not allowed in the name');
      return;
    }

    if (/[^a-zA-Z\s]/.test(trimmedName)) {
      setError('Special characters are not allowed');
      return;
    }

    if (/[A-Z]/.test(trimmedName)) {
      setError('Please enter your name using only lowercase letters');
      return;
    }

    // Fallback exact match Check if the name contains only lowercase letters
    if (!/^[a-z]+$/.test(trimmedName)) {
      setError('Please enter a valid, purely lowercase name');
      return;
    }
    
    await incrementVisitorCount();
    login(trimmedName);
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center z-[9998] text-white backdrop-blur-md bg-black/35 overflow-hidden">
      {/* Animated gradient orbs in background */}
      <motion.div
        className="absolute w-[500px] h-[500px] rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ top: '10%', left: '20%' }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-pink-500/20 to-orange-500/20 blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ bottom: '10%', right: '20%' }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 200,
          damping: 25,
          duration: 0.8
        }}
        style={{
          rotateX,
          rotateY,
          x: translateX,
          y: translateY,
          transformStyle: "preserve-3d",
        }}
        className="flex flex-col items-center relative z-10"
      >
        {/* Avatar with enhanced animations */}
        <motion.div
          className="w-28 h-28 mb-6 rounded-full glass-morphism-strong backdrop-blur-2xl border-2 border-white/30 flex items-center justify-center shadow-2xl relative overflow-hidden"
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Rotating gradient background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-purple-500/20 to-pink-500/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Sparkles */}
          <motion.div
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          >
            <Sparkles className="absolute top-2 right-2 w-4 h-4 text-yellow-300" />
            <Sparkles className="absolute bottom-2 left-2 w-3 h-3 text-blue-300" />
          </motion.div>
          
          <User className="w-14 h-14 text-white/90 relative z-10" style={{ transform: "translateZ(20px)" }} />
        </motion.div>

        {/* Title with letter animation */}
        <motion.h2 
          className="text-2xl font-semibold mb-8 drop-shadow-lg tracking-wide"
          style={{ transform: "translateZ(30px)" }}
        >
          {"Sahil OS".split("").map((char, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ 
                delay: 0.1 + (i * 0.05),
                type: "spring",
                stiffness: 300,
                damping: 15
              }}
              whileHover={{ 
                y: -5,
                color: "#60a5fa",
                transition: { duration: 0.2 }
              }}
              className="inline-block cursor-default"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col items-center w-72" style={{ transform: "translateZ(20px)" }}>
          <motion.div 
            className="relative w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <motion.input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Enter Password"
              className="w-full glass-morphism backdrop-blur-2xl border-2 border-white/30 rounded-full pl-4 pr-12 py-3 text-center text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/40 transition-all shadow-lg"
              autoFocus
              whileFocus={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
            
            {/* Animated border on focus */}
            {isFocused && (
              <motion.div
                className="absolute inset-0 rounded-full border-2 border-blue-400/50"
                initial={{ scale: 1, opacity: 0 }}
                animate={{ scale: 1.05, opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
            
            <motion.button 
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full glass-morphism-strong hover:bg-white/40 flex items-center justify-center transition-all shadow-lg"
              whileHover={{ scale: 1.15, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <ArrowRight className="w-4 h-4 text-white" />
            </motion.button>
          </motion.div>

          <motion.p 
            className="text-white/70 text-sm mt-4 font-medium drop-shadow-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            please enter your name
          </motion.p>

          {error && (
            <motion.p 
              initial={{ opacity: 0, y: -10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="text-red-400 text-xs mt-3 font-medium glass-morphism backdrop-blur-xl px-4 py-2 rounded-full border border-red-400/30 shadow-lg"
            >
              {error}
            </motion.p>
          )}
        </form>
      </motion.div>
    </div>
  );
}
