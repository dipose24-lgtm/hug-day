import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Camera } from 'lucide-react';

// --- Ambient Layer ---
const FloatingHearts = () => {
  const hearts = Array.from({ length: 12 });
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            y: '110vh', 
            x: `${Math.random() * 100}vw`, 
            opacity: Math.random() * 0.2 + 0.15,
            scale: Math.random() * 0.5 + 0.5
          }}
          animate={{ 
            y: '-10vh',
          }}
          transition={{ 
            duration: Math.random() * 7 + 8, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 10
          }}
          className="absolute text-accent-pink/30 text-2xl"
        >
          <motion.div
            animate={{ x: [0, 20, -20, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            💕
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
};

// --- Sub-components for Phases ---

const Welcome = ({ onNext }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-4 relative z-10"
    >
      {/* Sparkle particles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-yellow-400/40 text-xl"
          initial={{ 
            x: (Math.random() - 0.5) * 400, 
            y: (Math.random() - 0.5) * 400,
            scale: 0,
            opacity: 0
          }}
          animate={{ 
            scale: [0, 1, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{ 
            duration: Math.random() * 2 + 2, 
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        >
          ✦
        </motion.div>
      ))}

      <motion.div
        className="relative mb-8"
      >
        <motion.div 
          className="absolute inset-0 bg-primary-warm/30 blur-3xl rounded-full"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: [0, 5, -5, 0] }}
          transition={{ 
            scale: { type: "spring", damping: 12 },
            rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
          className="text-8xl relative z-10"
        >
          🤗
        </motion.div>
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-6xl md:text-7xl font-heading mb-4 text-romantic-brown"
      >
        Hug Day
      </motion.h1>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-4 mb-8"
      >
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-romantic-brown/30" />
        <span className="text-xl italic font-body">February 12th</span>
        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-romantic-brown/30" />
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="space-y-2 mb-12"
      >
        <p className="text-2xl italic font-body text-romantic-brown/80">“Some feelings are too deep for words…”</p>
        <p className="text-2xl italic font-body text-romantic-brown/80">“They can only be felt in a warm embrace 💕”</p>
      </motion.div>

      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.9 }}
        onClick={onNext}
        className="shimmer-btn text-xl"
      >
        Come, hold me close ✨
      </motion.button>

      {/* Small floating hearts near bottom */}
      <div className="absolute bottom-10 flex gap-8">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -10, 0], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 2 + i, repeat: Infinity }}
            className="text-pink-400/40 text-2xl"
          >
            💗
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

const Interaction = ({ onNext }) => {
  const [armProgress, setArmProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const [hugComplete, setHugComplete] = useState(false);

  useEffect(() => {
    let interval;
    if (isHolding && armProgress < 100) {
      interval = setInterval(() => {
        setArmProgress(prev => Math.min(prev + 1.5, 100));
      }, 30);
    } else if (!isHolding && armProgress > 0 && !hugComplete) {
      interval = setInterval(() => {
        setArmProgress(prev => Math.max(prev - 2, 0));
      }, 30);
    }

    if (armProgress >= 100 && !hugComplete) {
      setHugComplete(true);
      setTimeout(() => onNext(), 800);
    }

    return () => clearInterval(interval);
  }, [isHolding, armProgress, hugComplete, onNext]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-4 relative z-10"
    >
      <h2 className="text-4xl font-heading mb-2">Hold to embrace</h2>
      <p className="text-xl font-body italic mb-8">Press and hold… bring them together 💕</p>

      <div className="relative w-80 h-80 rounded-full flex items-center justify-center overflow-hidden">
        <motion.div 
          className="absolute inset-0 bg-primary-warm/20 blur-2xl"
          animate={{ scale: isHolding ? 1.2 : 1 }}
        />
        
        {/* Silhouettes */}
        <div className="relative w-full h-full flex items-center justify-between px-4">
          {/* Left Silhouette */}
          <motion.div 
            style={{ x: (armProgress / 100) * 50 }}
            className="relative z-10"
          >
            <svg width="100" height="180" viewBox="0 0 100 180">
              {/* Head */}
              <ellipse cx="50" cy="30" rx="15" ry="18" fill="hsl(20,30%,55%)" />
              {/* Torso */}
              <path 
                d="M50 50 Q70 60 70 100 Q70 160 50 170 Q30 160 30 100 Q30 60 50 50" 
                fill="hsl(20,30%,55%)" 
              />
              {/* Arm */}
              <motion.path
                d="M65 70 Q90 70 95 100"
                stroke="hsl(20,30%,55%)"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                style={{ 
                  pathLength: 0.3 + (armProgress / 100) * 0.7,
                  rotate: -10 + (armProgress / 100) * 10 
                }}
              />
            </svg>
          </motion.div>

          {/* Center Heart */}
          <motion.div
            style={{ 
              scale: 0.3 + (armProgress / 100) * 1.2,
              opacity: 0.3 + (armProgress / 100) * 0.7
            }}
            className="text-6xl z-20 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            💕
          </motion.div>

          {/* Right Silhouette */}
          <motion.div 
            style={{ x: -(armProgress / 100) * 50 }}
            className="relative z-10"
          >
            <svg width="100" height="180" viewBox="0 0 100 180">
              {/* Head */}
              <ellipse cx="50" cy="30" rx="15" ry="18" fill="hsl(350,40%,65%)" />
              {/* Torso */}
              <path 
                d="M50 50 Q30 60 30 100 Q30 160 50 170 Q70 160 70 100 Q70 60 50 50" 
                fill="hsl(350,40%,65%)" 
              />
              {/* Arm */}
              <motion.path
                d="M35 70 Q10 70 5 100"
                stroke="hsl(350,40%,65%)"
                strokeWidth="10"
                strokeLinecap="round"
                fill="none"
                style={{ 
                  pathLength: 0.3 + (armProgress / 100) * 0.7,
                  rotate: 10 - (armProgress / 100) * 10
                }}
              />
            </svg>
          </motion.div>
        </div>

        {/* Interaction Overlay */}
        <button
          onMouseDown={() => setIsHolding(true)}
          onMouseUp={() => setIsHolding(false)}
          onMouseLeave={() => setIsHolding(false)}
          onTouchStart={() => setIsHolding(true)}
          onTouchEnd={() => setIsHolding(false)}
          className="absolute inset-0 z-30 cursor-pointer opacity-0 w-full h-full"
          disabled={hugComplete}
        >
          Hold
        </button>

        {/* Sparkles on complete */}
        {hugComplete && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: 0, y: 0 }}
                animate={{ 
                  scale: [0, 1.5, 0], 
                  x: (Math.random() - 0.5) * 200, 
                  y: (Math.random() - 0.5) * 200 
                }}
                transition={{ duration: 0.8 }}
                className="text-yellow-400"
              >
                ✨
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-12 w-64">
        <div className="h-2 w-full bg-romantic-brown/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-primary-warm to-accent-pink"
            style={{ width: `${armProgress}%` }}
          />
        </div>
        <p className="mt-4 font-body italic text-romantic-brown/70">
          {hugComplete ? "Embraced! 💕" : isHolding ? "Keep holding… 🤗" : "Press & hold the silhouettes"}
        </p>
      </div>
    </motion.div>
  );
};

const Message = ({ onNext }) => {
  const message = `Hug day is it? 
The first time I did hug you on those stairs? calming my demons down? bringing down the fires of my hell that burnt me too much? 
Trust me thats the first time I got my home back.I was safe.I was home.I was claimed. 
And all of that happened only in your presence.Every moment we spent in that hug? snuggling inside our breathe? making us realise that we're our only home forever? 
From hugging on stairs secretly to hugging our hands in bus stands? sleeping on each other's warmth in a couch? 
All of it feels like some dream from a fantasy that both of us felt too hard to even imagine. 
And yet we hugged at VR. 
Made a million confessions to each other secretly on that dining table? 
Made a zillion I love you's on that road when we hugged? 
Trust me every hug of ours is a memory that I'd wanna cherish over and over again.Cz every moment of it? was us making ourselves "only ours" forever and ever. 
Unna first time hug pantu thoongurappo I felt like 
"I can be anything I wanna be and nobody will question me now." 
and I wanted to make you feel "Enna irundhalum seri.Enakkaga avan iruppan.Ennodadha." 
Even though we made ourselves like that in every breathe of ours... 
Still I'd ask you out for a hug now. 
When we feel tired to run 
When we feel too excited to start our home 
When we wanna feel nothing else but our warmth. 

I promise I'd make them shoulders more stronger so that you won't worry valikkumaanu thangame. 
Will you? 
Call me "inga vaa.To my arms?" 
Till eternity and beyond? 
Would you? my valentine hug me tight and let every confession you held for me? 
Pannuviyadi....my chellam.....cutie....aathukaari? 
With hugs and snuggles filled with warmth 
Your huggy hubby 
Your cutie pie.`;
  
  const [displayText, setDisplayText] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [yesScale, setYesScale] = useState(1);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (displayText.length < message.length) {
      const timeout = setTimeout(() => {
        setDisplayText(message.slice(0, displayText.length + 1));
      }, 30);
      return () => clearTimeout(timeout);
    } else {
      setIsTypingComplete(true);
    }
  }, [displayText]);

  const handleNo = () => {
    setNoCount(prev => prev + 1);
    setYesScale(prev => prev + 0.15);
    setNoPos({
      x: (Math.random() - 0.5) * 200,
      y: (Math.random() - 0.5) * 150
    });
  };

  const handleYes = () => {
    setShowCelebration(true);
    setTimeout(() => onNext(), 2000);
  };

  const noTexts = ["No 💔", "Are you sure? 🥺", "Really?? 😢", "Last chance… 💕"];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center min-h-screen text-center px-4 relative z-10 py-10"
    >
      <div className="max-w-2xl w-full romantic-card max-h-[90vh] flex flex-col">
        <div className="text-5xl mb-4 shrink-0">🤗</div>
        <h3 className="text-3xl font-heading mb-6 shrink-0">A Message From My Heart</h3>
        
        <div className="bg-orange-50/50 p-6 rounded-2xl text-lg font-body italic leading-relaxed text-left relative overflow-y-auto scrollbar-hide whitespace-pre-line flex-grow">
          {displayText}
          {!isTypingComplete && <span className="inline-block w-2 h-6 bg-romantic-brown animate-pulse ml-1" />}
        </div>

        <AnimatePresence>
          {isTypingComplete && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 shrink-0 pb-2"
            >
              <div className="text-3xl mb-2 animate-bounce">🤗</div>
              <h4 className="text-xl font-heading mb-1">Will you be my Valentine?</h4>
              <p className="text-sm font-body italic mb-4">Just one little hug… please? 🥺</p>

              <div className="flex flex-wrap items-center justify-center gap-4 min-h-[60px]">
                <motion.button
                  style={{ scale: yesScale }}
                  onClick={handleYes}
                  className="bg-gradient-to-r from-red-400 to-pink-500 text-white font-heading px-8 py-3 rounded-full shadow-lg"
                >
                  Yes! 💕
                </motion.button>

                {noCount < 3 ? (
                  <motion.button
                    animate={{ x: noPos.x, y: noPos.y }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    onClick={handleNo}
                    className="border border-romantic-brown/30 px-6 py-2 rounded-full font-body italic"
                  >
                    {noTexts[Math.min(noCount, noTexts.length - 1)]}
                  </motion.button>
                ) : (
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="italic text-romantic-brown/60"
                  >
                    The ‘No’ ran away! 😄
                  </motion.p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showCelebration && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/20 backdrop-blur-sm">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1.5 }}
            className="text-8xl mb-4"
          >
            🥰
          </motion.div>
          <motion.h2 className="text-5xl font-heading text-pink-600">Yay!! 💕</motion.h2>
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ x: 0, y: 0, opacity: 1 }}
              animate={{ 
                x: (Math.random() - 0.5) * 400, 
                y: (Math.random() - 0.5) * 400,
                opacity: 0,
                scale: 2
              }}
              transition={{ duration: 1 }}
              className="absolute text-3xl"
            >
              💕
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

const Photo = () => {
  const caption = `The moment when 5 hrs with you felt like 5 mins at home.Never ending songs filled in our love? dirty dirty teases making us fall even more harder for each other? snuggles and wraps that made us unofficially husband-wife? the sandal is the time we got.Eternal.Peace.And the black? thats us building through our own darknesses into our home filled with warmth of only us. 
Enakku idhu maari unkooda mattum dhaan life full ah irkkanum.Be ourselves.Be together.Be home.With you.And us.`;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center w-full text-center px-4 relative z-10 py-12"
    >
      <motion.div 
        className="fixed inset-0 bg-primary-warm/10 blur-3xl rounded-full pointer-events-none"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
      <div className="flex flex-col items-center w-full max-w-4xl mx-auto">
        <h2 className="text-4xl font-heading mb-2">Our Moment 🤗</h2>
        <p className="text-xl font-body italic mb-8">A frame for us, sealed with warmth</p>

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 15 }}
          className="relative mb-12 shrink-0"
        >
          <div className="w-80 h-[450px] rounded-2xl border-4 border-white shadow-2xl overflow-hidden bg-gradient-to-br from-orange-50 to-pink-50 flex flex-col items-center justify-center group relative">
            {/* User Image (always visible if present) */}
            <div className="absolute inset-0 bg-cover bg-center transition-all duration-700 z-0" 
                 style={{ backgroundImage: "url('/photo.jpg'), url('/photo.png'), url('/photo.jpeg')" }} />
            
            {/* Default Placeholder Image (Fallback/Overlay) */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516589174184-c68526514b4c?q=80&w=640&auto=format&fit=crop')] bg-cover bg-center opacity-30 grayscale-0 transition-all duration-700" />
            
            <motion.div 
              className="absolute inset-0 border-2 border-primary-warm/40 rounded-2xl pointer-events-none"
              animate={{ scale: [1, 1.02, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </div>

          {/* Floating emojis - Adjusted for portrait frame */}
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -left-10 text-4xl"
          >
            🤗
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -10, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute -bottom-10 -right-10 text-4xl"
          >
            💕
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-2xl romantic-card p-8 mb-12"
        >
          <p className="text-xl font-body italic text-romantic-brown leading-relaxed whitespace-pre-line text-left">
            {caption}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

// --- Main App Component ---

function App() {
  const [phase, setPhase] = useState("welcome");

  return (
    <div className="relative min-h-screen w-full bg-romantic-gradient overflow-x-hidden">
      <FloatingHearts />
      
      <main className="relative z-10 w-full h-full">
        <AnimatePresence mode="wait">
          {phase === "welcome" && (
            <Welcome key="welcome" onNext={() => setPhase("interaction")} />
          )}
          {phase === "interaction" && (
            <Interaction key="interaction" onNext={() => setPhase("message")} />
          )}
          {phase === "message" && (
            <Message key="message" onNext={() => setPhase("photo")} />
          )}
          {phase === "photo" && (
            <Photo key="photo" />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
