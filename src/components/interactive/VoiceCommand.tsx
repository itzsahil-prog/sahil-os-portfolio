import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, MicOff } from 'lucide-react';

interface VoiceCommandProps {
  onCommand?: (command: string) => void;
  commands?: Record<string, () => void>;
  className?: string;
}

export function VoiceCommand({ onCommand, commands, className = '' }: VoiceCommandProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [recognition, setRecognition] = useState<any>(null);
  const commandsRef = useRef(commands);
  const onCommandRef = useRef(onCommand);

  useEffect(() => {
    commandsRef.current = commands;
    onCommandRef.current = onCommand;
  }, [commands, onCommand]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.log('Speech recognition not supported');
      return;
    }

    const recognitionInstance = new SpeechRecognition();
    recognitionInstance.continuous = true;
    recognitionInstance.interimResults = true;
    recognitionInstance.lang = 'en-US';

    recognitionInstance.onresult = (event: any) => {
      const current = event.resultIndex;
      const transcriptText = event.results[current][0].transcript;
      setTranscript(transcriptText);

      if (event.results[current].isFinal) {
        const command = transcriptText.toLowerCase().trim();
        
        // Execute command if it matches
        if (commandsRef.current && commandsRef.current[command]) {
          commandsRef.current[command]();
        }
        
        // Callback for custom handling
        if (onCommandRef.current) {
          onCommandRef.current(command);
        }
        
        setTranscript('');
      }
    };

    recognitionInstance.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    setRecognition(recognitionInstance);

    return () => {
      if (recognitionInstance) {
        recognitionInstance.stop();
      }
    };
  }, []);

  const toggleListening = () => {
    if (!recognition) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  if (!recognition) return null;

  return (
    <div className={`fixed bottom-32 right-6 z-[9999] ${className}`}>
      <motion.button
        onClick={toggleListening}
        className={`glass-morphism-strong backdrop-blur-2xl p-4 rounded-full border ${
          isListening ? 'border-red-400 bg-red-500/20' : 'border-white/20'
        } shadow-2xl`}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={isListening ? {
          boxShadow: [
            '0 0 0 0 rgba(239, 68, 68, 0.4)',
            '0 0 0 20px rgba(239, 68, 68, 0)',
          ]
        } : {}}
        transition={{ duration: 1.5, repeat: isListening ? Infinity : 0 }}
      >
        {isListening ? (
          <MicOff className="w-6 h-6 text-red-400" />
        ) : (
          <Mic className="w-6 h-6 text-white" />
        )}
      </motion.button>

      <AnimatePresence>
        {transcript && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute bottom-20 right-0 glass-morphism-strong backdrop-blur-2xl px-4 py-2 rounded-lg border border-white/20 shadow-xl max-w-xs"
          >
            <p className="text-white text-sm">{transcript}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
