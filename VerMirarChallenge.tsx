import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Binoculars, 
  Eye, 
  Trophy, 
  User, 
  RotateCcw, 
  ArrowRight, 
  Sparkles, 
  Zap,
  Search,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types ---

interface Question {
  id: number;
  sentence: string;
  translation: string;
  options: string[];
  correct: string;
  explanation: string;
}

// --- Data: 20 Questions (Ver vs Mirar) ---

const QUESTIONS: Question[] = [
  { id: 1, sentence: "Yo ____ la televisión todas las noches.", translation: "Ես ամեն գիշեր հեռուստացույց եմ դիտում:", options: ["veo", "miro"], correct: "veo", explanation: "Հեռուստացույց դիտելը սովորաբար 'ver' է (eng: watch/see content):" },
  { id: 2, sentence: "¡____ ese coche rojo!", translation: "Նայի՛ր այդ կարմիր մեքենային:", options: ["Mira", "Ve"], correct: "Mira", explanation: "Ուշադրություն հրավիրելիս օգտագործվում է 'mirar' (eng: look at):" },
  { id: 3, sentence: "No puedo ____ nada sin mis gafas.", translation: "Առանց ակնոցի ես ոչինչ չեմ տեսնում:", options: ["ver", "mirar"], correct: "ver", explanation: "Տեսնելու ունակությունը 'ver' է (eng: see):" },
  { id: 4, sentence: "Ellos ____ el paisaje desde el balcón.", translation: "Նրանք պատշգամբից նայում են բնապատկերին:", options: ["ven", "miran"], correct: "miran", explanation: "Դիտավորյալ նայելը 'mirar' է:" },
  { id: 5, sentence: "¿Has ____ mi móvil?", translation: "Տեսե՞լ ես հեռախոսս:", options: ["visto", "mirado"], correct: "visto", explanation: "Ինչ-որ բան պատահական կամ փնտրելիս տեսնելը 'ver' է:" },
  { id: 6, sentence: "Estamos ____ una película de terror.", translation: "Մենք սարսափ ֆիլմ ենք դիտում:", options: ["viendo", "mirando"], correct: "viendo", explanation: "Ֆիլմ դիտելը 'ver' է:" },
  { id: 7, sentence: "Él se ____ en el espejo.", translation: "Նա նայում է իրեն հայելու մեջ:", options: ["ve", "mira"], correct: "mira", explanation: "Հայելու մեջ նայելը 'mirar' է:" },
  { id: 8, sentence: "Desde aquí se ____ el mar.", translation: "Այստեղից երևում է ծովը:", options: ["ve", "mira"], correct: "ve", explanation: "Երբ ինչ-որ բան տեսանելի է, օգտագործվում է 'ver':" },
  { id: 9, sentence: "Ella ____ fijamente a los ojos.", translation: "Նա ուշադիր նայում է աչքերի մեջ:", options: ["ve", "mira"], correct: "mira", explanation: "Ուշադիր նայելը 'mirar' է:" },
  { id: 10, sentence: "Ayer ____ a tu hermano en el cine.", translation: "Երեկ եղբորդ տեսա կինոթատրոնում:", options: ["vi", "miré"], correct: "vi", explanation: "Հանդիպելը/տեսնելը 'ver' է:" },
  { id: 11, sentence: "¡No ____ hacia atrás!", translation: "Հետ մի՛ նայիր:", options: ["veas", "mires"], correct: "mires", explanation: "Հրամայական ձևով նայելը 'mirar' է:" },
  { id: 12, sentence: "¿Quieres ____ las fotos del viaje?", translation: "Ուզո՞ւմ ես տեսնել ճամփորդության նկարները:", options: ["ver", "mirar"], correct: "ver", explanation: "Լուսանկարներ դիտելը/տեսնելը 'ver' է:" },
  { id: 13, sentence: "El gato ____ a los pájaros.", translation: "Կատուն հետևում (նայում) է թռչուններին:", options: ["ve", "mira"], correct: "mira", explanation: "Հետևելը կամ դիտելը 'mirar' է:" },
  { id: 14, sentence: "Mañana voy a ____ a mis abuelos.", translation: "Վաղը գնալու եմ տեսնելու տատիկիս ու պապիկիս:", options: ["ver", "mirar"], correct: "ver", explanation: "Այցելելը/տեսնելը 'ver' է:" },
  { id: 15, sentence: "Él ____ el reloj para ver la hora.", translation: "Նա նայեց ժամացույցին ժամը տեսնելու համար:", options: ["vio", "miró"], correct: "miró", explanation: "Ժամացույցին նայելը 'mirar' է:" },
  { id: 16, sentence: "Nosotros ____ el partido de fútbol.", translation: "Մենք ֆուտբոլային հանդիպում ենք դիտում:", options: ["vemos", "miramos"], correct: "vemos", explanation: "Խաղ դիտելը 'ver' է:" },
  { id: 17, sentence: "A veces ____ las nubes pasar.", translation: "Երբեմն ես նայում եմ, թե ինչպես են ամպերը անցնում:", options: ["veo", "miro"], correct: "miro", explanation: "Դիտավորյալ դիտելը 'mirar' է:" },
  { id: 18, sentence: "¿Puedes ____ la diferencia?", translation: "Կարո՞ղ ես տեսնել տարբերությունը:", options: ["ver", "mirar"], correct: "ver", explanation: "Տարբերակելը/ըմբռնելը 'ver' է:" },
  { id: 19, sentence: "Ten cuidado, no ____ por donde caminas.", options: ["ves", "miras"], translation: "Զգույշ եղիր, չես նայում, թե ուր ես քայլում:", correct: "miras", explanation: "Քայլելիս ուղղությանը նայելը 'mirar' է:" },
  { id: 20, sentence: "Me gusta ____ salir el sol.", translation: "Ինձ դուր է գալիս տեսնել, թե ինչպես է արևը ծագում:", options: ["ver", "mirar"], correct: "ver", explanation: "Բնության երևույթը տեսնելը 'ver' է:" }
];

// --- Components ---

const BinocularSelection = ({ onSelect, selectedIdx, winningIdx, nextTranslation }: { 
  onSelect: (idx: number) => void;
  selectedIdx: number | null;
  winningIdx: number;
  nextTranslation: string;
}) => {
  const funnyChars = ["🤡", "🤪", "🦦", "🦄", "🐸"];
  // Stable random funny character for each binocular index
  const [funnySeed] = useState(() => Math.floor(Math.random() * funnyChars.length));

  return (
    <div className="flex flex-col items-center gap-8 py-8 w-full">
      <div className="flex gap-4 md:gap-8 justify-center items-center">
        {[0, 1, 2].map((i) => {
          const isSelected = selectedIdx === i;
          const isWinning = winningIdx === i;
          const isRevealed = selectedIdx !== null;

          return (
            <motion.button
              key={i}
              disabled={isRevealed}
              whileHover={!isRevealed ? { scale: 1.1, rotate: 2 } : {}}
              whileTap={!isRevealed ? { scale: 0.9 } : {}}
              onClick={() => onSelect(i)}
              className={`relative w-24 h-24 md:w-40 md:h-40 rounded-3xl flex items-center justify-center shadow-2xl border-b-8 transition-all duration-500 overflow-hidden ${
                isRevealed 
                  ? (isWinning ? 'bg-emerald-600 border-emerald-900' : 'bg-rose-900 border-rose-950') 
                  : 'bg-indigo-600 border-indigo-900 hover:bg-indigo-500'
              }`}
            >
              <AnimatePresence mode="wait">
                {!isRevealed ? (
                  <motion.div key="icon" exit={{ opacity: 0, scale: 0.5 }}>
                    <Binoculars size={48} className="text-white md:w-[64px] md:h-[64px]" />
                  </motion.div>
                ) : (
                  <motion.div 
                    key="content" 
                    initial={{ opacity: 0, scale: 2 }} 
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center p-2 text-center"
                  >
                    {isWinning ? (
                       <div className="space-y-1">
                          <Sparkles className="text-yellow-400 mx-auto mb-1" />
                          <p className="text-[8px] md:text-xs font-black uppercase tracking-widest text-white/60">New Clue</p>
                          <p className="text-[10px] md:text-sm font-bold text-white leading-tight px-1">{nextTranslation}</p>
                       </div>
                    ) : (
                       <span className="text-4xl md:text-6xl">{funnyChars[(funnySeed + i) % funnyChars.length]}</span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default function VerMirarChallenge() {
  const [view, setView] = useState<'intro' | 'play' | 'binocular' | 'result'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [scores, setScores] = useState({ Gor: 0, Gayane: 0 });
  const [turn, setTurn] = useState<'Gor' | 'Gayane'>('Gor');
  const [feedback, setFeedback] = useState<{ correct: boolean; msg: string } | null>(null);
  
  // Binocular Logic
  const [winningIdx, setWinningIdx] = useState(0);
  const [selectedBinocular, setSelectedBinocular] = useState<number | null>(null);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (feedback && !feedback.correct && view === 'play') {
      timer = setTimeout(() => {
        nextTurn();
      }, 5000);
    }
    return () => clearTimeout(timer);
  }, [feedback, view]);

  const startChallenge = () => {
    setView('play');
    setCurrentIdx(0);
    setScores({ Gor: 0, Gayane: 0 });
    setTurn('Gor');
    setFeedback(null);
    setWinningIdx(Math.floor(Math.random() * 3));
    setSelectedBinocular(null);
  };

  const handleAnswer = (opt: string) => {
    if (feedback) return;
    const isCorrect = opt === QUESTIONS[currentIdx].correct;
    
    if (isCorrect) {
      setScores(s => ({ ...s, [turn]: s[turn] + 1 }));
      setFeedback({ correct: true, msg: QUESTIONS[currentIdx].explanation });
      
      // Prepare winning binocular for reward phase
      setWinningIdx(Math.floor(Math.random() * 3));
      setSelectedBinocular(null);

      // Proceed to binocular selection if correct
      setTimeout(() => setView('binocular'), 1500);
    } else {
      setFeedback({ correct: false, msg: QUESTIONS[currentIdx].explanation });
    }
  };

  const handleBinocularSelect = (idx: number) => {
    setSelectedBinocular(idx);
    // User can see the result, then click a button to continue
  };

  const nextTurn = () => {
    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(c => c + 1);
      setTurn(t => t === 'Gor' ? 'Gayane' : 'Gor');
      setFeedback(null);
      setSelectedBinocular(null);
      setView('play');
    } else {
      setView('result');
      confetti({ particleCount: 200, spread: 80, origin: { y: 0.6 } });
    }
  };

  return (
    <div className="min-h-screen bg-[#02020a] text-white font-sans p-4 md:p-8 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background Grid Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="grid grid-cols-12 h-full w-full">
          {[...Array(144)].map((_, i) => (
            <div key={i} className="border border-indigo-500 h-24 w-full" />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">

        {/* INTRO */}
        {view === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -50 }}
            className="z-10 text-center space-y-12 max-w-xl"
          >
            <div className="space-y-6">
              <div className="flex justify-center gap-12">
                 <div className="relative">
                    <User size={80} className="text-orange-500" />
                    <div className="absolute -top-2 -right-2 bg-orange-600 rounded-full p-2"><Eye size={20} /></div>
                 </div>
                 <div className="relative">
                    <User size={80} className="text-blue-500" />
                    <div className="absolute -top-2 -right-2 bg-blue-600 rounded-full p-2"><Search size={20} /></div>
                 </div>
              </div>
              <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none">
                Vision <span className="text-indigo-500">Battle</span>
              </h1>
              <p className="text-stone-400 font-bold italic text-lg leading-relaxed max-w-md mx-auto">
                Տեսնել (Ver) թե՞ Նայել (Mirar): Գոռը և Գայանեն մրցում են ուշադրության մեջ: Ճիշտ պատասխանեք և ստացեք հնարավորություն ընտրելու գաղտնի հեռադիտակը:
              </p>
            </div>

            <button 
              onClick={startChallenge}
              className="w-full py-8 bg-indigo-600 hover:bg-indigo-500 rounded-[50px] font-black text-3xl uppercase italic tracking-tighter shadow-3xl transition-all active:scale-95 flex items-center justify-center gap-4 border-b-[10px] border-indigo-900"
            >
              Start Mission <Binoculars size={32} />
            </button>
          </motion.div>
        )}

        {/* PLAY */}
        {view === 'play' && (
          <motion.div 
            key="play"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="z-10 w-full max-w-4xl flex flex-col items-center gap-12"
          >
            {/* HUD */}
            <div className="flex justify-between items-center w-full px-6">
               <div className={`p-4 rounded-3xl border-2 transition-all ${turn === 'Gor' ? 'bg-orange-600 border-white shadow-xl' : 'bg-stone-900 border-stone-800 opacity-50'}`}>
                  <div className="flex items-center gap-4">
                     <User size={24} />
                     <span className="font-black">Gor: {scores.Gor}</span>
                  </div>
               </div>
               <div className="flex items-center gap-2 text-indigo-500 font-black">
                  <Binoculars />
                  <span>{currentIdx + 1} / {QUESTIONS.length}</span>
               </div>
               <div className={`p-4 rounded-3xl border-2 transition-all ${turn === 'Gayane' ? 'bg-blue-600 border-white shadow-xl' : 'bg-stone-900 border-stone-800 opacity-50'}`}>
                  <div className="flex items-center gap-4">
                     <User size={24} />
                     <span className="font-black">Gayane: {scores.Gayane}</span>
                  </div>
               </div>
            </div>

            {/* Question Area */}
            <div className="w-full bg-stone-900/80 backdrop-blur-xl border-4 border-stone-800 p-8 md:p-12 rounded-[50px] space-y-8 text-center shadow-4xl">
               <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter text-white leading-tight">
                 {QUESTIONS[currentIdx].sentence.split(QUESTIONS[currentIdx].correct.toLowerCase()).map((part, i, arr) => (
                   <span key={i}>
                     {part}
                     {i < arr.length - 1 && <span className="text-indigo-500 underline decoration-4 md:decoration-8 underline-offset-[8px]">____</span>}
                   </span>
                 ))}
               </h2>
               <div className="inline-block px-6 py-2 bg-indigo-500/10 rounded-full">
                  <p className="text-indigo-300 font-bold italic text-lg md:text-xl">
                    {QUESTIONS[currentIdx].translation}
                  </p>
               </div>
            </div>

            {/* Answer Options */}
            <div className="grid grid-cols-2 gap-6 w-full max-w-2xl">
               {QUESTIONS[currentIdx].options.map(opt => {
                 const isCorrectStatus = opt === QUESTIONS[currentIdx].correct;
                 return (
                   <button
                     key={opt}
                     disabled={!!feedback}
                     onClick={() => handleAnswer(opt)}
                     className={`
                       py-8 md:py-12 rounded-[40px] font-black text-4xl uppercase italic tracking-tighter transition-all border-b-[8px]
                       ${feedback 
                         ? (isCorrectStatus ? 'bg-emerald-600 border-emerald-900' : 'bg-rose-900 border-rose-950 opacity-20')
                         : 'bg-stone-800 border-stone-950 hover:bg-stone-700 active:translate-y-2 active:border-b-0'
                       }
                     `}
                   >
                     {opt}
                   </button>
                 );
               })}
            </div>

            {/* Feedback HUD */}
            <div className="min-h-[100px] mt-4">
               {feedback && (
                 <motion.div 
                   initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                   className={`flex flex-col items-center gap-4 font-bold italic ${feedback.correct ? 'text-emerald-500' : 'text-rose-500'}`}
                 >
                    <div className="flex items-center gap-2 uppercase tracking-widest text-sm font-black">
                       {feedback.correct ? <CheckCircle2 size={24} /> : <XCircle size={24} />}
                       {feedback.correct ? "Vision Clear!" : "Blurred Vision"}
                    </div>
                    <p className="text-stone-400 text-base max-w-sm text-center leading-relaxed px-4">{feedback.msg}</p>
                    
                    {!feedback.correct && (
                      <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={nextTurn} 
                        className="mt-2 px-8 py-3 bg-white text-black rounded-full uppercase text-xs font-black tracking-widest shadow-xl flex items-center gap-2"
                      >
                        Try Next One <ArrowRight size={16} />
                      </motion.button>
                    )}
                 </motion.div>
               )}
            </div>
          </motion.div>
        )}

        {/* BINOCULAR SELECTION */}
        {view === 'binocular' && (
          <motion.div 
            key="binocular"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center space-y-8 w-full max-w-2xl px-4"
          >
            <div className="space-y-4">
              <Sparkles size={60} className="text-yellow-500 mx-auto animate-pulse" />
              <h2 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase">Reward Unlocked!</h2>
              <p className="text-stone-400 font-bold italic">Ընտրե՛ք մեկ հեռադիտակ՝ նոր բառը բացելու համար:</p>
            </div>
            
            <BinocularSelection 
              onSelect={handleBinocularSelect} 
              selectedIdx={selectedBinocular}
              winningIdx={winningIdx}
              nextTranslation={currentIdx < QUESTIONS.length - 1 ? QUESTIONS[currentIdx + 1].translation : "Final Stretch!"}
            />

            {selectedBinocular !== null && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={nextTurn}
                className="w-full py-6 md:py-8 bg-white text-black rounded-[40px] font-black text-2xl uppercase italic tracking-tighter shadow-3xl active:scale-95 transition-all flex items-center justify-center gap-4 border-b-8 border-stone-300"
              >
                Next Mission <ArrowRight size={32} />
              </motion.button>
            )}
          </motion.div>
        )}

        {/* RESULT */}
        {view === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
            className="z-10 text-center space-y-12 max-w-lg w-full"
          >
            <Trophy size={160} className="mx-auto text-yellow-500 drop-shadow-[0_0_60px_rgba(234,179,8,0.4)] animate-bounce" />
            
            <div className="bg-stone-900 border border-stone-800 p-12 rounded-[60px] space-y-8 shadow-4xl backdrop-blur-xl">
               <h2 className="text-6xl font-black italic tracking-tighter uppercase leading-none">Mission Over</h2>
               
               <div className="grid grid-cols-2 gap-6">
                  <div className="p-8 rounded-[40px] bg-orange-600/10 border border-orange-500/20">
                     <p className="text-[10px] font-black uppercase text-orange-500 mb-2">Gor's Vision</p>
                     <p className="text-7xl font-black italic">{scores.Gor}</p>
                  </div>
                  <div className="p-8 rounded-[40px] bg-blue-600/10 border border-blue-500/20">
                     <p className="text-[10px] font-black uppercase text-blue-500 mb-2">Gayane's Vision</p>
                     <p className="text-7xl font-black italic">{scores.Gayane}</p>
                  </div>
               </div>

               <div className="bg-indigo-500/10 p-8 rounded-[40px] border border-indigo-500/20">
                  <p className="text-2xl font-black italic text-indigo-400 leading-tight">
                    {scores.Gor > scores.Gayane ? "🔭 Գոռը տեսնում է ամեն ինչ! Նա իսկական դիտորդ է:" : 
                     scores.Gayane > scores.Gor ? "🏁 Գայանեն անառիկ տեսողություն ունի: Հաղթանակ:" : 
                     "👥 Իդեալական հավասարություն: Դուք երկուսդ էլ ամենատես եք:"}
                  </p>
               </div>
            </div>

            <button 
              onClick={() => setView('intro')}
              className="w-full py-9 bg-white text-black rounded-[50px] font-black text-4xl uppercase italic tracking-tighter shadow-3xl active:scale-95 transition-all flex items-center justify-center gap-4"
            >
              Restart Mission <RotateCcw size={40} />
            </button>
          </motion.div>
        )}

      </AnimatePresence>

      <footer className="fixed bottom-10 opacity-10 pointer-events-none">
         <p className="text-[10px] font-black uppercase tracking-[1em]">Vision Challenge: Ver vs Mirar</p>
      </footer>

    </div>
  );
}
