import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { Play, Square, ArrowRight, Music, Volume2 } from "lucide-react";

// Music note configuration
const notes = ["C4", "D4", "E4", "F4", "G4", "A4", "B4", "C5"];
const colors = [
  "bg-red-400", "bg-orange-400", "bg-yellow-400", "bg-green-400", 
  "bg-blue-400", "bg-indigo-400", "bg-purple-400", "bg-pink-400"
];

// Instruments available
const instruments = [
  { id: "piano", name: "Piano", icon: "🎹" },
  { id: "flute", name: "Flûte", icon: "🎵" },
  { id: "guitar", name: "Guitare", icon: "🎸" },
  { id: "drums", name: "Batterie", icon: "🥁" },
];

interface MusicComposerProps {
  onSave?: (composition: string) => void;
}

const MusicComposer = ({ onSave }: MusicComposerProps) => {
  const [composition, setComposition] = useState<string[][]>([
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", ""],
  ]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedInstrument, setSelectedInstrument] = useState("piano");
  const [tempo, setTempo] = useState(120);
  const [volume, setVolume] = useState(0.5);
  const [aiSuggestion, setAiSuggestion] = useState<string[][]>([]);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const { toast } = useToast();

  // Initialize audio context on component mount
  useEffect(() => {
    // Create AudioContext when needed (on user interaction) to comply with browser policies
    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  // Function to toggle a note in the composition grid
  const toggleNote = (row: number, col: number) => {
    const newComposition = [...composition];
    newComposition[row][col] = newComposition[row][col] ? "" : notes[col];
    setComposition(newComposition);
  };

  // Function to play a single note
  const playNote = (note: string) => {
    if (!note) return;
    
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    // Map note to frequency (simplified mapping)
    const noteFrequencies: Record<string, number> = {
      "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, 
      "G4": 392.00, "A4": 440.00, "B4": 493.88, "C5": 523.25
    };
    
    // Apply instrument characteristics
    let waveform: OscillatorType = "sine";
    switch (selectedInstrument) {
      case "piano":
        waveform = "triangle";
        break;
      case "flute":
        waveform = "sine";
        break;
      case "guitar":
        waveform = "sawtooth";
        break;
      case "drums":
        waveform = "square";
        break;
    }
    
    oscillator.type = waveform;
    oscillator.frequency.value = noteFrequencies[note] || 440;
    
    // Apply volume
    gainNode.gain.value = volume;
    
    // Connect nodes
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Play note
    oscillator.start();
    
    // Apply ADSR envelope based on instrument
    const attackTime = selectedInstrument === "drums" ? 0.01 : 0.05;
    const releaseTime = selectedInstrument === "piano" ? 0.3 : 
                       (selectedInstrument === "flute" ? 0.2 : 
                       (selectedInstrument === "guitar" ? 0.1 : 0.05));
    
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(volume, ctx.currentTime + attackTime);
    gainNode.gain.linearRampToValueAtTime(0, ctx.currentTime + releaseTime);
    
    // Stop the oscillator after release
    setTimeout(() => {
      oscillator.stop();
      oscillator.disconnect();
      gainNode.disconnect();
    }, releaseTime * 1000);
  };

  // Function to play the full composition
  const playComposition = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    
    // Calculate note duration based on tempo (beats per minute)
    const noteDuration = 60 / tempo;
    
    // Play each row in sequence
    composition.forEach((row, rowIndex) => {
      setTimeout(() => {
        row.forEach((note, colIndex) => {
          if (note) {
            playNote(note);
          }
        });
      }, rowIndex * noteDuration * 1000);
    });
    
    // Reset playing state after completion
    setTimeout(() => {
      setIsPlaying(false);
    }, composition.length * noteDuration * 1000);
  };
  
  // Function to stop playback
  const stopMusic = () => {
    setIsPlaying(false);
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  // Function to clear the composition
  const clearComposition = () => {
    setComposition([
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
      ["", "", "", "", "", "", "", ""],
    ]);
    toast({
      title: "Composition effacée",
      description: "Ta composition a été effacée. Tu peux recommencer à créer !",
    });
  };

  // Function to get an AI suggestion
  const getAISuggestion = () => {
    // In a real application, this would call an AI service
    // For now, we'll generate a simple melody pattern
    
    // Simple predefined patterns based on music theory
    const patterns = [
      // C major scale ascending
      [["C4", "", "", "", "", "", "", ""],
       ["", "D4", "", "", "", "", "", ""],
       ["", "", "E4", "", "", "", "", ""],
       ["", "", "", "F4", "", "", "", ""],
       ["", "", "", "", "G4", "", "", ""],
       ["", "", "", "", "", "A4", "", ""],
       ["", "", "", "", "", "", "B4", ""],
       ["", "", "", "", "", "", "", "C5"]],
      
      // Simple C major chord progression (C-F-G-C)
      [["C4", "", "E4", "", "G4", "", "", ""],
       ["", "", "", "", "", "", "", ""],
       ["F4", "", "A4", "", "C5", "", "", ""],
       ["", "", "", "", "", "", "", ""],
       ["G4", "", "B4", "", "D4", "", "", ""],
       ["", "", "", "", "", "", "", ""],
       ["C4", "", "E4", "", "G4", "", "", ""],
       ["", "", "", "", "", "", "", ""]],
      
      // Simple melody in C major
      [["C4", "", "E4", "", "G4", "", "", ""],
       ["", "", "", "F4", "", "A4", "", ""],
       ["", "D4", "", "", "G4", "", "", ""],
       ["C4", "", "", "", "", "", "", ""],
       ["", "", "E4", "", "", "G4", "", ""],
       ["", "D4", "", "F4", "", "", "", ""],
       ["", "", "", "", "G4", "", "", ""],
       ["C4", "", "", "", "", "", "", ""]]
    ];
    
    // Select a random pattern
    const randomPattern = patterns[Math.floor(Math.random() * patterns.length)];
    setAiSuggestion(randomPattern);
    setShowSuggestion(true);
    
    toast({
      title: "Suggestion IA générée",
      description: "L'IA a créé une mélodie pour t'inspirer. Clique sur 'Appliquer' pour l'utiliser dans ta composition.",
    });
  };

  // Function to apply the AI suggestion
  const applyAISuggestion = () => {
    if (showSuggestion && aiSuggestion.length > 0) {
      setComposition(aiSuggestion);
      setShowSuggestion(false);
      toast({
        title: "Suggestion appliquée",
        description: "La mélodie de l'IA a été ajoutée à ta composition. Tu peux maintenant la modifier à ta guise !",
      });
    }
  };

  // Function to save the composition
  const handleSave = () => {
    if (onSave) {
      onSave(JSON.stringify(composition));
    }
    toast({
      title: "Composition sauvegardée",
      description: "Ta création a été sauvegardée avec succès !",
    });
  };

  return (
    <div className="music-composer bg-white p-6 rounded-xl shadow-md">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h3 className="text-2xl font-bold text-kid-pink flex items-center gap-2">
          <Music className="h-6 w-6" /> Compositeur IA
        </h3>
        
        <div className="flex flex-wrap gap-2">
          {/* Playback controls */}
          <Button 
            onClick={playComposition} 
            disabled={isPlaying} 
            className={`${isPlaying ? 'bg-gray-400' : 'bg-kid-pink hover:bg-pink-600'} rounded-full`}
          >
            <Play className="h-4 w-4 mr-2" /> Jouer
          </Button>
          
          <Button 
            onClick={stopMusic} 
            variant="outline" 
            className="border-2 border-kid-pink text-kid-pink rounded-full"
          >
            <Square className="h-4 w-4 mr-2" /> Arrêter
          </Button>
          
          <Button 
            onClick={clearComposition} 
            variant="outline" 
            className="border-2 border-gray-300 text-gray-700 rounded-full"
          >
            Effacer
          </Button>
          
          <Button 
            onClick={handleSave} 
            className="bg-kid-blue hover:bg-blue-600 rounded-full"
          >
            Sauvegarder
          </Button>
        </div>
      </div>
      
      {/* Instrument selection */}
      <div className="mb-6">
        <h4 className="font-bold text-kid-blue mb-2">Choisis ton instrument</h4>
        <div className="flex flex-wrap gap-3">
          {instruments.map((instrument) => (
            <button 
              key={instrument.id}
              onClick={() => setSelectedInstrument(instrument.id)}
              className={`px-4 py-2 rounded-full flex items-center gap-2 transition-colors ${
                selectedInstrument === instrument.id 
                  ? 'bg-kid-pink text-white' 
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              <span className="text-xl">{instrument.icon}</span>
              <span>{instrument.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Controls for tempo and volume */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-kid-blue">Tempo: {tempo} BPM</h4>
          </div>
          <Slider 
            value={[tempo]} 
            min={60} 
            max={200} 
            step={1}
            onValueChange={(value) => setTempo(value[0])} 
            className="mb-4"
          />
        </div>
        
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-kid-blue">Volume</h4>
            <Volume2 className="h-5 w-5 text-kid-blue" />
          </div>
          <Slider 
            value={[volume * 100]} 
            min={0} 
            max={100} 
            step={1}
            onValueChange={(value) => setVolume(value[0] / 100)} 
            className="mb-4"
          />
        </div>
      </div>
      
      {/* Note grid */}
      <div className="music-grid overflow-x-auto mb-6">
        <div className="grid-container min-w-[600px]">
          {/* Column headers (note names) */}
          <div className="grid grid-cols-8 gap-2 mb-2">
            {notes.map((note, index) => (
              <div 
                key={note} 
                className={`${colors[index]} rounded p-2 text-center font-bold text-white`}
              >
                {note}
              </div>
            ))}
          </div>
          
          {/* Note grid */}
          <div className="grid gap-2">
            {composition.map((row, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-8 gap-2">
                {row.map((noteValue, colIndex) => (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    className={`h-12 rounded border-2 transition-all ${
                      noteValue 
                        ? `${colors[colIndex]} border-${colors[colIndex]} opacity-100` 
                        : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                    }`}
                    onClick={() => toggleNote(rowIndex, colIndex)}
                    onMouseEnter={(e) => {
                      if (e.buttons === 1) {
                        toggleNote(rowIndex, colIndex);
                      }
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* AI assistance */}
      <div className="bg-kid-pink/10 p-4 rounded-xl mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h4 className="font-bold text-kid-pink mb-1">Assistant IA</h4>
            <p className="text-sm">
              Laisse l'IA t'aider à créer une mélodie intéressante !
            </p>
          </div>
          
          <div className="flex gap-2">
            <Button 
              onClick={getAISuggestion}
              className="bg-kid-pink hover:bg-pink-600 rounded-full"
            >
              Générer une mélodie
            </Button>
            
            {showSuggestion && (
              <Button 
                onClick={applyAISuggestion}
                className="bg-kid-blue hover:bg-blue-600 rounded-full"
              >
                <ArrowRight className="h-4 w-4 mr-2" /> Appliquer
              </Button>
            )}
          </div>
        </div>
      </div>
      
      {/* Education component */}
      <div className="bg-gray-50 p-4 rounded-xl">
        <h4 className="font-bold text-kid-blue mb-2">Le savais-tu?</h4>
        <p className="text-sm">
          Les intelligences artificielles peuvent apprendre les structures musicales en analysant 
          des milliers de chansons. Elles peuvent ensuite générer de nouvelles mélodies qui 
          respectent ces structures tout en étant originales !
        </p>
      </div>
    </div>
  );
};

export default MusicComposer;
