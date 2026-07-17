"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Droplet,
  Waves,
  Thermometer,
  Compass,
  ChevronLeft,
  ChevronRight,
  Info,
  Sparkles,
  Calculator,
  AlertCircle,
  RefreshCw,
  Globe,
  CloudRain,
  Sprout,
  CheckCircle,
  MessageSquare,
  HelpCircle,
  ArrowRight,
  Heart,
  Activity,
  Send,
  Sparkle
} from "lucide-react";

// Slide Definitions
interface Slide {
  id: number;
  title: string;
  category: string;
}

const SLIDES: Slide[] = [
  { id: 0, title: "El Milagro de la Vida", category: "Portada" },
  { id: 1, title: "Propiedades Científicas", category: "Física y Química" },
  { id: 2, title: "El Ciclo Eterno", category: "Simulador" },
  { id: 3, title: "La Paradoja de la Abundancia", category: "Distribución" },
  { id: 4, title: "Nuestra Huella Invisible", category: "Calculadora" },
  { id: 5, title: "Pregúntale a la Hidrosfera", category: "Inteligencia Artificial" },
];

interface DistItem {
  label: string;
  value: number;
  color: string;
  opacity?: number;
}

interface DistCategoryData {
  title: string;
  items: DistItem[];
  notePrefix: string;
  notePrefixColor: string;
  note: string;
}

const DIST_DATA: Record<string, DistCategoryData> = {
  total: {
    title: "Nivel 1: Agua Terrestre Total",
    items: [
      { label: "Agua Salina (Océanos y Mares)", value: 97.5, color: "#5A8DCC" },
      { label: "Agua Dulce Total", value: 2.5, color: "#8E9775" },
    ],
    notePrefix: "Nota:",
    notePrefixColor: "#5A8DCC",
    note: "De los 1.400 millones de kilómetros cúbicos de agua en el planeta, la inmensa mayoría está disuelta en cloruro de sodio y otros minerales insolubles en los océanos."
  },
  fresh: {
    title: "Nivel 2: Desglose del Agua Dulce (2.5% del total)",
    items: [
      { label: "Glaciares y Casquetes Polares (Sólido)", value: 68.7, color: "#5A8DCC", opacity: 0.8 },
      { label: "Agua Subterránea (Acuíferos)", value: 30.1, color: "#8E9775" },
      { label: "Agua Superficial y Atmosférica", value: 1.2, color: "#C4A484" },
    ],
    notePrefix: "Tragedia geográfica:",
    notePrefixColor: "#5A8DCC",
    note: "Más de dos tercios de nuestra agua dulce está congelada en la Antártida, Groenlandia y glaciares continentales lejanos, inaccesibles para el uso humano cotidiano."
  },
  liquid: {
    title: "Nivel 3: Desglose del Agua Superficial (1.2% del agua dulce)",
    items: [
      { label: "Humedad del Suelo, Admósfera y Biomasa", value: 79.1, color: "#C4A484" },
      { label: "Lagos de Agua Dulce", value: 20.9, color: "#5A8DCC" },
      { label: "Ríos Superficiales", value: 0.49, color: "#5A8DCC", opacity: 0.7 },
    ],
    notePrefix: "Conclusión científica:",
    notePrefixColor: "#8E9775",
    note: "Los ríos (donde captamos casi todo el suministro público) representan menos de una centésima de toda el agua superficial líquida, equivalente al 0.0001% de toda el agua de la Tierra."
  }
};

interface ContinentData {
  name: string;
  stressLevel: "Bajo" | "Medio" | "Alto" | "Extremo" | "Medio-Alto";
  stressColor: string;
  stressBg: string;
  stressPercent: number;
  availability: string;
  populationNoAccess: string;
  description: string;
  hotspots: string[];
  metrics: {
    label: string;
    value: number;
    color: string;
  }[];
}

const CONTINENT_DATA: Record<string, ContinentData> = {
  africa: {
    name: "África",
    stressLevel: "Alto",
    stressColor: "#E28743",
    stressBg: "bg-[#FFF7ED] text-[#C2410C] border-[#FFEDD5]",
    stressPercent: 68,
    availability: "3,800 m³/año",
    populationNoAccess: "400M",
    description: "La paradoja de África reside en sus vastos ríos subutilizados y acuíferos no mapeados. El estrés hídrico es severo en el Norte y el Sahel debido a la aridez extrema y la falta de infraestructura crítica de almacenamiento.",
    hotspots: ["Cuenca del Nilo", "Sinaí y Sahel", "Acuífero Nubio", "Sudáfrica"],
    metrics: [
      { label: "Uso Agrícola", value: 85, color: "#8E9775" },
      { label: "Uso Doméstico", value: 10, color: "#5A8DCC" },
      { label: "Uso Industrial", value: 5, color: "#C4A484" }
    ]
  },
  asia: {
    name: "Asia",
    stressLevel: "Extremo",
    stressColor: "#C94A4A",
    stressBg: "bg-[#FEF2F2] text-[#991B1B] border-[#FEE2E2]",
    stressPercent: 84,
    availability: "2,900 m³/año",
    populationNoAccess: "1,200M",
    description: "Alberga casi el 60% de la población global pero solo dispone del 36% del agua dulce mundial. El sobrebombeo extremo para riego agrícola está colapsando los acuíferos subterráneos a un ritmo alarmante.",
    hotspots: ["Norte de China", "Llanura del Ganges (India)", "Península Arábiga", "Asia Central"],
    metrics: [
      { label: "Uso Agrícola", value: 81, color: "#8E9775" },
      { label: "Uso Doméstico", value: 12, color: "#5A8DCC" },
      { label: "Uso Industrial", value: 7, color: "#C4A484" }
    ]
  },
  north_america: {
    name: "América del Norte",
    stressLevel: "Medio-Alto",
    stressColor: "#DDAF3E",
    stressBg: "bg-[#FEF3C7] text-[#92400E] border-[#FEF3C7]",
    stressPercent: 47,
    availability: "14,500 m³/año",
    populationNoAccess: "25M",
    description: "Existe un marcado contraste geográfico: abundancia hídrica en el norte (Canadá) y escasez crítica en el suroeste de EE.UU. y México. El río Colorado ya no llega al mar de forma natural la mayor parte del año.",
    hotspots: ["Cuenca del Río Colorado", "Acuífero de Ogallala", "Valle Central de California", "Norte de México"],
    metrics: [
      { label: "Uso Agrícola", value: 40, color: "#8E9775" },
      { label: "Uso Doméstico", value: 15, color: "#5A8DCC" },
      { label: "Uso Industrial", value: 45, color: "#C4A484" }
    ]
  },
  south_america: {
    name: "América del Sur",
    stressLevel: "Bajo",
    stressColor: "#4B8F56",
    stressBg: "bg-[#F0FDF4] text-[#166534] border-[#DCFCE7]",
    stressPercent: 18,
    availability: "32,000 m³/año",
    populationNoAccess: "35M",
    description: "Posee la mayor reserva mundial de agua dulce por escorrentía (Cuenca del Amazonas). Sin embargo, enfrenta graves crisis locales por retroceso acelerado de glaciares andinos y estrés de infraestructura urbana.",
    hotspots: ["Glaciares de los Andes", "Nordeste de Brasil", "Acuífero Guaraní", "Metrópolis costeras"],
    metrics: [
      { label: "Uso Agrícola", value: 70, color: "#8E9775" },
      { label: "Uso Doméstico", value: 18, color: "#5A8DCC" },
      { label: "Uso Industrial", value: 12, color: "#C4A484" }
    ]
  },
  europa: {
    name: "Europa",
    stressLevel: "Medio",
    stressColor: "#DDAF3E",
    stressBg: "bg-[#FEF3C7] text-[#92400E] border-[#FEF3C7]",
    stressPercent: 32,
    availability: "4,200 m³/año",
    populationNoAccess: "15M",
    description: "La cuenca del Mediterráneo sufre sequías recurrentes agravadas por la agricultura intensiva de exportación. En el norte, el agua es más abundante pero enfrenta severos desafíos por escorrentías industriales.",
    hotspots: ["Península Ibérica", "Valle del Po (Italia)", "Cuenca del Río Rin", "Zona del Mar Egeo"],
    metrics: [
      { label: "Uso Agrícola", value: 35, color: "#8E9775" },
      { label: "Uso Doméstico", value: 20, color: "#5A8DCC" },
      { label: "Uso Industrial", value: 45, color: "#C4A484" }
    ]
  },
  oceania: {
    name: "Oceanía",
    stressLevel: "Medio",
    stressColor: "#DDAF3E",
    stressBg: "bg-[#FEF3C7] text-[#92400E] border-[#FEF3C7]",
    stressPercent: 39,
    availability: "19,000 m³/año",
    populationNoAccess: "4M",
    description: "Australia es el continente habitado más seco del planeta, con una variabilidad climática extrema. La escorrentía es muy baja en la cuenca Murray-Darling, obligando a regulaciones de cuotas sumamente estrictas.",
    hotspots: ["Cuenca Murray-Darling", "Gran Cuenca Artesiana", "Islas del Pacífico", "Australia Occidental"],
    metrics: [
      { label: "Uso Agrícola", value: 74, color: "#8E9775" },
      { label: "Uso Doméstico", value: 16, color: "#5A8DCC" },
      { label: "Uso Industrial", value: 10, color: "#C4A484" }
    ]
  }
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [direction, setDirection] = useState<number>(0); // -1 for left, 1 for right

  // Slide navigation handlers declared first to prevent temporal dead zone issues
  const nextSlide = useCallback(() => {
    if (currentSlide < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlide(prev => prev + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(prev => prev - 1);
    }
  }, [currentSlide]);

  const goToSlide = useCallback((idx: number) => {
    setDirection(idx > currentSlide ? 1 : -1);
    setCurrentSlide(idx);
  }, [currentSlide]);

  // Slide 2: Active Property
  const [activeProperty, setActiveProperty] = useState<number>(0);

  // Slide 3: Active Water Cycle Stage
  const [activeCycleStage, setActiveCycleStage] = useState<string>("evaporacion");

  // Slide 4: Interactive Distribution Category
  const [activeDistCategory, setActiveDistCategory] = useState<string>("total");
  const [slide3View, setSlide3View] = useState<"distribution" | "stress">("distribution");
  const [selectedContinent, setSelectedContinent] = useState<string>("africa");

  // Slide 5: Water Footprint Calculator Form
  const [calcInputs, setCalcInputs] = useState({
    showerTime: 8, // minutes per day
    dietType: "omnivore-moderate", // vegan, vegetarian, omnivore-moderate, omnivore-heavy
    coffeeCups: 2, // cups per day
    clothesItems: 2, // items purchased per month
  });

  // Calculate footprint variables directly in render (derived state avoids useEffect cascading render warnings)
  const directShower = calcInputs.showerTime * 12 * 365;

  let indirectDiet = 1800000; // omnivore-moderate default (1.8 million L/year)
  if (calcInputs.dietType === "vegan") indirectDiet = 900000;
  else if (calcInputs.dietType === "vegetarian") indirectDiet = 1200000;
  else if (calcInputs.dietType === "omnivore-heavy") indirectDiet = 2600000;

  const indirectCoffee = calcInputs.coffeeCups * 140 * 365;
  const indirectClothes = calcInputs.clothesItems * 2500 * 12;

  const totalFootprint = directShower + indirectDiet + indirectCoffee + indirectClothes;

  // Slide 6: Chat with Gemini
  const [chatMessages, setChatMessages] = useState<Array<{ role: string; content: string }>>([
    {
      role: "model",
      content: "¡Hola! Soy La Hidrosfera, tu guía interactiva sobre la ciencia del agua. Pregúntame sobre sus propiedades físicas únicas, el ciclo del agua, la huella hídrica o cómo conservarla. ¿Por dónde te gustaría empezar?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Handle keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        prevSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, nextSlide, prevSlide]);

  // Scroll chat to bottom on new message
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatLoading]);

  // Submit message to server-side Gemini API
  const handleSendChatMessage = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim() || isChatLoading) return;

    const newMessages = [...chatMessages, { role: "user", content: textToSend }];
    setChatMessages(newMessages);
    if (!customText) setChatInput("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/app/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatMessages.slice(1), // omit the initial welcome message from history
        }),
      });

      const data = await response.json();
      if (data.error) {
        setChatMessages(prev => [
          ...prev,
          { role: "model", content: `Disculpa, ha ocurrido un error: ${data.error}` },
        ]);
      } else {
        setChatMessages(prev => [...prev, { role: "model", content: data.content }]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setChatMessages(prev => [
        ...prev,
        { role: "model", content: "Error al conectar con La Hidrosfera. Verifica tu conexión e inténtalo de nuevo." },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Animation variants for slide transition
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.95,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
      },
    }),
  };

  // Preset Questions for Slide 6
  const PRESET_QUESTIONS = [
    "¿Por qué el hielo flota en el agua?",
    "¿Qué es el agua virtual y un ejemplo?",
    "¿Cómo regula el agua el clima mundial?",
    "¿Qué es la escasez de agua física vs económica?",
  ];

  return (
    <div id="hydro-container" className="min-h-screen bg-[#F7F9FA] text-[#2C3E50] flex flex-col hydro-grid relative selection:bg-[#7FB5FF] selection:text-white">
      
      {/* Background Ambience Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#7FB5FF]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#A5C9CA]/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Header Panel */}
      <header id="hydro-header" className="border-b border-[#E2E8F0] bg-white/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-[#7FB5FF] opacity-80 rounded-full shadow-sm">
            <Waves className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-display font-extrabold tracking-tight text-[#2C3E50]">
              LA HIDROSFERA
            </h1>
            <p className="text-xs font-mono text-[#5A8DCC] font-bold">Ciencia, Vida y Sostenibilidad</p>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="hidden md:flex items-center space-x-1.5 bg-white p-1 rounded-xl border border-[#EDF2F7] shadow-sm">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
                currentSlide === idx
                  ? "bg-[#E1EEFF] text-[#5A8DCC] border border-[#5A8DCC]/30 font-semibold"
                  : "text-[#718096] hover:text-[#2C3E50] hover:bg-[#EDF2F7]"
              }`}
            >
              {slide.category}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          <div className="px-3 py-1 bg-white border border-[#E2E8F0] rounded-lg flex items-center space-x-1.5 font-mono text-xs text-[#718096] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#8E9775] animate-pulse" />
            <span>Simulador Activo</span>
          </div>
        </div>
      </header>

      {/* Slide Canvas Wrapper */}
      <main id="hydro-canvas" className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col justify-center relative min-h-[550px]">
        
        {/* Navigation Hotkeys overlay */}
        <div className="absolute right-6 top-2 hidden lg:flex items-center space-x-2 text-slate-500 text-xs font-mono">
          <span>Usa</span>
          <kbd className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-slate-300">←</kbd>
          <kbd className="px-1.5 py-0.5 bg-slate-900 border border-slate-800 rounded text-slate-300">→</kbd>
          <span>para navegar</span>
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentSlide}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="w-full"
            >
              
              {/* SLIDE 0: COVER */}
              {currentSlide === 0 && (
                <div id="slide-0" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6">
                  <div className="lg:col-span-7 space-y-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[#E1EEFF] text-[#5A8DCC] border border-[#7FB5FF]/20">
                      <Sparkles className="w-3.5 h-3.5 mr-1.5 text-[#5A8DCC]" />
                      Presentación Científica Interactiva
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1A202C] tracking-tight leading-tight">
                      El agua no es un recurso más. <br />
                      <span className="italic font-normal text-[#5A8DCC]">
                        Es el motor de la vida.
                      </span>
                    </h2>
                    <p className="text-base md:text-lg text-[#4A5568] leading-relaxed max-w-xl">
                      Cubre el 71% de la superficie planetaria, compone el 60% de nuestra masa corporal y define el clima de cada rincón de la Tierra. Explora la ciencia íntima del compuesto más fascinante del universo.
                    </p>
                    
                    <div className="flex flex-wrap gap-4 pt-2">
                      <button
                        onClick={nextSlide}
                        className="px-8 py-4 bg-[#2C3E50] text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:bg-[#1A202C] transition-all flex items-center group cursor-pointer"
                      >
                        Iniciar Presentación
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                      <button
                        onClick={() => goToSlide(4)}
                        className="px-8 py-4 border-2 border-[#CBD5E0] text-[#4A5568] bg-white hover:bg-[#F8FAFC] rounded-2xl transition-all flex items-center font-medium cursor-pointer"
                      >
                        <Calculator className="w-4 h-4 mr-2 text-[#5A8DCC]" />
Calcular mi huella
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E2E8F0] max-w-lg">
                      <div>
                        <div className="text-2xl font-bold font-display text-[#5A8DCC]">1.4B km³</div>
                        <div className="text-xs text-[#718096]">Agua total en la Tierra</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold font-display text-[#8E9775]">100%</div>
                        <div className="text-xs text-[#718096]">Esencial para procesos orgánicos</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold font-display text-[#2C3E50]">H₂O</div>
                        <div className="text-xs text-[#718096]">Estructura molecular dipolar</div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual representation of a large drop and flowing waves */}
                  <div className="lg:col-span-5 flex justify-center relative">
                    <div className="absolute inset-0 bg-[#A5C9CA] rounded-[60px] opacity-10 rotate-3 scale-95 pointer-events-none"></div>
                    <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-white border border-[#EDF2F7] shadow-2xl flex items-center justify-center relative p-8">
                      {/* Water ripple circles */}
                      <div className="absolute inset-4 rounded-full border border-[#7FB5FF]/20 animate-[ping_8s_infinite]" />
                      <div className="absolute inset-12 rounded-full border border-[#A5C9CA]/20 animate-[ping_6s_infinite]" />
                      
                      {/* Central Water Drop Shape */}
                      <div className="w-44 h-44 bg-gradient-to-b from-[#7FB5FF] to-[#5A8DCC] rounded-full rounded-tr-[10px] transform rotate-45 flex items-center justify-center shadow-2xl shadow-[#5A8DCC]/30 relative">
                        <Waves className="w-16 h-16 text-white/90 -rotate-45" />
                        <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-white/20 blur-[2px]" />
                      </div>

                      {/* Accent cards */}
                      <div className="absolute -bottom-4 right-2 bg-white border border-[#EDF2F7] p-3.5 rounded-xl shadow-xl flex items-center space-x-3">
                        <div className="p-2 bg-[#E1EEFF] text-[#5A8DCC] rounded-lg">
                          <Droplet className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-[#718096] font-medium">Calidad de vida</p>
                          <p className="text-sm font-bold text-[#2C3E50]">100% vital</p>
                        </div>
                      </div>

                      <div className="absolute -top-4 left-2 bg-white border border-[#EDF2F7] p-3.5 rounded-xl shadow-xl flex items-center space-x-3">
                        <div className="p-2 bg-[#8E9775]/20 text-[#8E9775] rounded-lg">
                          <Globe className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-xs text-[#718096] font-medium">Planeta Azul</p>
                          <p className="text-sm font-bold text-[#2C3E50]">71% Océano</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 1: SCIENTIFIC PROPERTIES */}
              {currentSlide === 1 && (
                <div id="slide-1" className="space-y-6 py-4">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="text-xs font-mono text-[#5A8DCC] uppercase tracking-widest font-bold">Anomalías de un compuesto común</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-[#2C3E50] tracking-tight">Las Propiedades Científicas Extraordinarias</h2>
                    <p className="text-sm md:text-base text-[#4A5568]">
                      A nivel molecular, el agua desobedece casi todas las leyes de la física clásica gracias a sus enlaces por puente de hidrógeno.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-4">
                    {/* Left - Properties Selection */}
                    <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
                      {[
                        {
                          title: "Densidad Anómala",
                          short: "El sólido flota sobre el líquido.",
                          icon: <Waves className="w-5 h-5" />,
                          desc: "A diferencia de la mayoría de sustancias, el hielo es menos denso que el agua líquida. Su máxima densidad se alcanza a los 4°C.",
                        },
                        {
                          title: "Alto Calor Específico",
                          short: "La batería térmica planetaria.",
                          icon: <Thermometer className="w-5 h-5" />,
                          desc: "Requiere una gran cantidad de calor para elevar su temperatura (1 cal/g°C), lo que le permite actuar como regulador térmico del clima mundial.",
                        },
                        {
                          title: "Elevada Tensión Superficial",
                          short: "Soporte físico y cohesión extrema.",
                          icon: <Activity className="w-5 h-5" />,
                          desc: "Su superficie actúa como una membrana elástica debido a las intensas fuerzas de cohesión interna entre sus moléculas.",
                        },
                        {
                          title: "Solvente Universal",
                          short: "El gran disolvente biológico.",
                          icon: <Compass className="w-5 h-5" />,
                          desc: "Su constante dieléctrica es muy elevada. Su naturaleza dipolar atrae y separa iones de casi cualquier sustancia polar.",
                        },
                      ].map((prop, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActiveProperty(idx)}
                          className={`w-full p-4 rounded-xl border text-left transition-all duration-300 flex items-start space-x-4 cursor-pointer ${
                            activeProperty === idx
                              ? "bg-[#E1EEFF] border-[#7FB5FF] shadow-md"
                              : "bg-white border-[#E2E8F0] hover:bg-[#F8FAFC]"
                          }`}
                        >
                          <div className={`p-2 rounded-lg transition-colors ${
                            activeProperty === idx ? "bg-[#7FB5FF]/20 text-[#5A8DCC]" : "bg-[#EDF2F7] text-[#718096]"
                          }`}>
                            {prop.icon}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-[#2C3E50] font-display">{prop.title}</h3>
                            <p className="text-xs text-[#718096] mt-1">{prop.short}</p>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Right - Deep Visual explanation panel */}
                    <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden shadow-sm">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#7FB5FF]/5 rounded-full blur-2xl pointer-events-none" />

                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeProperty}
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -15 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-6"
                        >
                          {activeProperty === 0 && (
                            <div className="space-y-4">
                              <span className="text-xs font-mono px-2 py-1 bg-[#E1EEFF] text-[#5A8DCC] rounded-md border border-[#7FB5FF]/20">Fórmula de Densidad</span>
                              <h3 className="text-2xl font-bold text-[#2C3E50] font-display">La Importancia Biológica del Hielo</h3>
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                Cuando el agua líquida se enfría, se contrae hasta los 4°C. Al seguir enfriándose por debajo de esta temperatura, se expande. Al congelarse, su volumen aumenta un 9%. Esta estructura hexagonal es espaciosa y disminuye su densidad.
                              </p>
                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between space-x-6">
                                <div className="space-y-2 max-w-[60%]">
                                  <p className="text-xs font-semibold text-[#2C3E50]">Efecto en la vida acuática:</p>
                                  <p className="text-xs text-[#4A5568]">
                                    En invierno, el hielo forma una capa aislante en la superficie de los lagos, permitiendo que el agua líquida a 4°C permanezca en el fondo y la vida sobreviva.
                                  </p>
                                </div>
                                <div className="w-24 h-24 bg-[#E1EEFF]/30 border border-[#7FB5FF]/20 rounded-xl flex items-center justify-center relative overflow-hidden">
                                  {/* Floating hexagonal lattice simulation */}
                                  <div className="w-14 h-14 border border-[#7FB5FF]/40 rounded-full flex items-center justify-center animate-spin">
                                    <div className="w-8 h-8 border border-[#7FB5FF]/30 rotate-45" />
                                  </div>
                                  <div className="absolute bottom-1 text-[10px] font-mono text-[#5A8DCC]">Lattice Hex</div>
                                </div>
                              </div>
                            </div>
                          )}

                          {activeProperty === 1 && (
                            <div className="space-y-4">
                              <span className="text-xs font-mono px-2 py-1 bg-[#8E9775]/10 text-[#8E9775] rounded-md border border-[#8E9775]/20">Termodinámica</span>
                              <h3 className="text-2xl font-bold text-[#2C3E50] font-display">El Amortiguador del Clima Global</h3>
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                El agua absorbe enormes cantidades de calor solar durante el día y las libera lentamente por la noche sin que varíe sustancialmente su propia temperatura. Esto mitiga las fluctuaciones estacionales y mantiene habitable el planeta.
                              </p>
                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between space-x-6">
                                <div className="space-y-2 max-w-[65%]">
                                  <p className="text-xs font-semibold text-[#2C3E50]">Capacidad calorífica comparada:</p>
                                  <p className="text-xs text-[#4A5568]">
                                    El calor específico del agua es el doble que el del alcohol y el quíntuple que el del aluminio o la arena. Por eso las zonas costeras tienen climas más estables.
                                  </p>
                                </div>
                                <div className="flex-1 flex flex-col space-y-1">
                                  <div className="text-[10px] font-mono text-[#718096]">Conductancia Térmica</div>
                                  <div className="h-2 bg-[#EDF2F7] rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-[#7FB5FF] to-[#8E9775] w-[90%]" />
                                  </div>
                                  <div className="flex justify-between text-[10px] text-[#718096]">
                                    <span>Agua (1.00)</span>
                                    <span>Sand (0.19)</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}

                          {activeProperty === 2 && (
                            <div className="space-y-4">
                              <span className="text-xs font-mono px-2 py-1 bg-emerald-500/10 text-emerald-700 rounded-md border border-emerald-500/20">Física de Fluidos</span>
                              <h3 className="text-2xl font-bold text-[#2C3E50] font-display">Tensión y Capilaridad en Acción</h3>
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                Las fuerzas de cohesión (puentes de hidrógeno) mantienen las moléculas unidas con gran fuerza. Esto permite la capilaridad, la capacidad del agua de trepar contra la gravedad por tubos estrechos como las raíces de árboles secuoyas.
                              </p>
                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between space-x-6">
                                <div className="space-y-2 max-w-[65%]">
                                  <p className="text-xs font-semibold text-[#2C3E50]">Aplicación práctica en plantas:</p>
                                  <p className="text-xs text-[#4A5568]">
                                    Permite el transporte ascendente de savia bruta desde el subsuelo profundo hasta hojas que se encuentran a más de 100 metros de altura, sin requerir una bomba mecánica.
                                  </p>
                                </div>
                                <div className="w-20 h-20 bg-white border border-[#E2E8F0] rounded-lg flex flex-col justify-end p-2 relative overflow-hidden">
                                  {/* Capillary animation tube */}
                                  <div className="absolute left-1/2 -translate-x-1/2 top-1 bottom-1 w-2.5 bg-[#F8FAFC] border-x border-[#E2E8F0] flex flex-col justify-end">
                                    <div className="h-[75%] bg-[#7FB5FF]/40 animate-pulse relative">
                                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#5A8DCC]" />
                                    </div>
                                  </div>
                                  <div className="text-[9px] text-center font-mono text-[#718096]">Tubo Capilar</div>
                                </div>
                              </div>
                            </div>
                          )}

                          {activeProperty === 3 && (
                            <div className="space-y-4">
                              <span className="text-xs font-mono px-2 py-1 bg-indigo-500/10 text-indigo-700 rounded-md border border-indigo-500/20">Química de Disolución</span>
                              <h3 className="text-2xl font-bold text-[#2C3E50] font-display">La Geometría Dipolar y la Vida</h3>
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                El átomo de oxígeno, altamente electronegativo, atrae los electrones del hidrógeno creando polos cargados positivamente (H) y negativamente (O). Esta carga desequilibrada desintegra estructuras salinas y minerales con extrema facilidad.
                              </p>
                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] flex items-center justify-between space-x-6">
                                <div className="space-y-2 max-w-[60%]">
                                  <p className="text-xs font-semibold text-[#2C3E50]">Transporte de nutrientes:</p>
                                  <p className="text-xs text-[#4A5568]">
                                    En la sangre y en el citoplasma celular, la asimilación e intercambio de iones (sodio, potasio, calcio) depende enteramente del agua como solvente.
                                  </p>
                                </div>
                                <div className="w-24 h-20 bg-white border border-[#E2E8F0] rounded-lg flex items-center justify-center p-2 relative">
                                  <div className="flex flex-col items-center">
                                    <div className="w-7 h-7 bg-red-500/20 border border-red-500 text-[10px] text-red-700 rounded-full flex items-center justify-center font-bold">O⁻</div>
                                    <div className="flex space-x-4 -mt-1.5">
                                      <div className="w-5 h-5 bg-[#7FB5FF]/20 border border-[#7FB5FF] text-[10px] text-[#5A8DCC] rounded-full flex items-center justify-center font-bold">H⁺</div>
                                      <div className="w-5 h-5 bg-[#7FB5FF]/20 border border-[#7FB5FF] text-[10px] text-[#5A8DCC] rounded-full flex items-center justify-center font-bold">H⁺</div>
                                    </div>
                                    <span className="text-[9px] font-mono mt-1 text-[#718096]">Ángulo 104.5°</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>

                      <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center space-x-2 text-xs text-[#718096]">
                        <Info className="w-4 h-4 text-[#5A8DCC] shrink-0" />
                        <span>Haz clic en cualquiera de las propiedades de la izquierda para analizar sus fundamentos moleculares.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 2: INTERACTIVE WATER CYCLE SIMULATOR */}
              {currentSlide === 2 && (
                <div id="slide-2" className="space-y-6 py-4">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="text-xs font-mono text-[#5A8DCC] uppercase tracking-widest font-bold">Motorizado por el sol y la gravedad</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-[#2C3E50] tracking-tight">El Ciclo Hidrológico Interactivo</h2>
                    <p className="text-sm md:text-base text-[#4A5568]">
                      Un ciclo de transferencia perpetua de materia y energía. El agua viaja en un viaje infinito entre los depósitos planetarios.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
                    {/* Left - Beautiful animated visual cycle map */}
                    <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-4 flex flex-col justify-between overflow-hidden relative min-h-[350px] shadow-sm">
                      <div className="absolute inset-0 pointer-events-none">
                        {/* Sun in top right */}
                        <div className="absolute top-6 right-8 w-16 h-16 bg-[#8E9775]/10 rounded-full blur-md animate-pulse border border-[#8E9775]/20" />
                        {/* Clouds */}
                        <div className="absolute top-12 left-1/4 w-28 h-8 bg-white/60 border border-[#E2E8F0] rounded-full blur-[1px] animate-[bounce_8s_infinite] shadow-sm" />
                        <div className="absolute top-8 left-1/2 w-20 h-6 bg-white/60 border border-[#E2E8F0] rounded-full blur-[1px] animate-[bounce_12s_infinite] shadow-sm" />
                      </div>

                      {/* Animated Hydroscape Map */}
                      <div className="relative flex-1 min-h-[250px] w-full flex items-center justify-center">
                        <svg viewBox="0 0 800 400" className="w-full h-full max-h-[300px]" fill="none" xmlns="http://www.w3.org/2000/svg">
                          {/* Sky / Air */}
                          <rect width="800" height="400" rx="16" fill="transparent" />

                          {/* Mountain Path */}
                          <path d="M 0 320 Q 250 150 450 120 Q 600 100 800 200 L 800 400 L 0 400 Z" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="2" />
                          <path d="M 120 280 L 220 200 Q 250 180 320 180 L 450 120 L 400 400 L 120 400 Z" fill="#E2E8F0" />
                          
                          {/* Glaciers peak */}
                          <path d="M 450 120 Q 520 110 580 140 L 520 180 Z" fill="#7FB5FF" opacity="0.3" />

                          {/* Ocean Basin (Left) */}
                          <path d="M 0 320 Q 150 320 200 340 Q 250 360 300 400 L 0 400 Z" fill="#7FB5FF" opacity="0.4" />
                          <path d="M 0 328 Q 120 328 180 348 L 220 400 L 0 400 Z" fill="#5A8DCC" opacity="0.6" />

                          {/* Interactive HOTSPOTS (Borders and text triggers) */}
                          
                          {/* 1. Evaporation Node */}
                          <g className="cursor-pointer" onClick={() => setActiveCycleStage("evaporacion")}>
                            <circle cx="100" cy="280" r="32" fill={activeCycleStage === "evaporacion" ? "rgba(127, 181, 255, 0.3)" : "rgba(127, 181, 255, 0.1)"} stroke="#5A8DCC" strokeWidth="1.5" className="transition-all duration-300" />
                            {/* Animated heat lines ascending */}
                            <path d="M 85 295 L 85 265 M 100 295 L 100 265 M 115 295 L 115 265" stroke="#5A8DCC" strokeWidth="2" strokeLinecap="round" opacity="0.7" className="animate-pulse" />
                            <text x="100" y="332" textAnchor="middle" fill="#5A8DCC" className="text-[12px] font-mono font-bold">Evaporación</text>
                          </g>

                          {/* 2. Condensation Node */}
                          <g className="cursor-pointer" onClick={() => setActiveCycleStage("condensacion")}>
                            <circle cx="340" cy="110" r="32" fill={activeCycleStage === "condensacion" ? "rgba(142, 151, 117, 0.3)" : "rgba(142, 151, 117, 0.1)"} stroke="#8E9775" strokeWidth="1.5" className="transition-all duration-300" />
                            <circle cx="330" cy="105" r="16" fill="#8E9775" opacity="0.3" />
                            <circle cx="355" cy="112" r="14" fill="#8E9775" opacity="0.3" />
                            <text x="340" y="162" textAnchor="middle" fill="#8E9775" className="text-[12px] font-mono font-bold">Condensación</text>
                          </g>

                          {/* 3. Precipitation Node */}
                          <g className="cursor-pointer" onClick={() => setActiveCycleStage("precipitacion")}>
                            <circle cx="560" cy="200" r="32" fill={activeCycleStage === "precipitacion" ? "rgba(127, 181, 255, 0.3)" : "rgba(127, 181, 255, 0.1)"} stroke="#5A8DCC" strokeWidth="1.5" className="transition-all duration-300" />
                            {/* Animated falling rain dashes */}
                            <path d="M 550 190 L 545 210 M 560 190 L 555 210 M 570 190 L 565 210" stroke="#5A8DCC" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                            <text x="560" y="252" textAnchor="middle" fill="#5A8DCC" className="text-[12px] font-mono font-bold">Precipitación</text>
                          </g>

                          {/* 4. Infiltration & Runoff Node */}
                          <g className="cursor-pointer" onClick={() => setActiveCycleStage("infiltracion")}>
                            <circle cx="420" cy="330" r="32" fill={activeCycleStage === "infiltracion" ? "rgba(142, 151, 117, 0.3)" : "rgba(142, 151, 117, 0.1)"} stroke="#8E9775" strokeWidth="1.5" className="transition-all duration-300" />
                            <path d="M 405 320 Q 420 330 435 320 Q 420 345 420 355" stroke="#8E9775" strokeWidth="2" strokeLinecap="round" />
                            <text x="420" y="382" textAnchor="middle" fill="#8E9775" className="text-[12px] font-mono font-bold">Infiltración</text>
                          </g>

                          {/* Connector Arrow Lines */}
                          <path d="M 140 260 Q 240 180 300 130" stroke="#5A8DCC" strokeWidth="1.5" strokeDasharray="4 4" markerEnd="url(#arrow)" />
                          <path d="M 380 110 Q 480 130 520 180" stroke="#8E9775" strokeWidth="1.5" strokeDasharray="4 4" />
                          <path d="M 528 220 Q 470 270 430 300" stroke="#5A8DCC" strokeWidth="1.5" strokeDasharray="4 4" />
                          <path d="M 388 340 Q 250 350 140 330" stroke="#8E9775" strokeWidth="1.5" strokeDasharray="4 4" />
                        </svg>
                      </div>

                      <p className="text-xs text-center text-[#718096]">
                        Haz clic en los nodos interactivos (<span className="text-[#5A8DCC] font-bold">Evaporación</span>, <span className="text-[#8E9775] font-bold">Condensación</span>, <span className="text-[#5A8DCC] font-bold">Precipitación</span>, o <span className="text-[#8E9775] font-bold">Infiltración</span>) en el gráfico.
                      </p>
                    </div>

                    {/* Right - Detailed Stage Explanatory Card */}
                    <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 flex flex-col justify-between shadow-sm">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeCycleStage}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-4"
                        >
                          {activeCycleStage === "evaporacion" && (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-[#E1EEFF] text-[#5A8DCC] rounded-lg">
                                  <Waves className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#2C3E50] font-display">1. Evaporación y Transpiración</h3>
                              </div>
                              
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                Impulsada por la radiación solar. El agua líquida superficial de océanos, ríos y lagos absorbe calor suficiente para romper los puentes de hidrógeno y pasar a fase gaseosa en forma de vapor de agua.
                              </p>

                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
                                <h4 className="text-xs font-semibold text-[#2C3E50]">Datos Clave:</h4>
                                <ul className="text-xs text-[#4A5568] space-y-2">
                                  <li className="flex items-start">
                                    <span className="text-[#5A8DCC] mr-2">•</span>
                                    <span>El 86% de toda la evaporación global se origina en los océanos.</span>
                                  </li>
                                  <li className="flex items-start">
                                    <span className="text-[#5A8DCC] mr-2">•</span>
                                    <span><strong>Evapotranspiración:</strong> La respiración de plantas aporta un 10% del vapor atmosférico terrestre.</span>
                                  </li>
                                  <li className="flex items-start">
                                    <span className="text-[#5A8DCC] mr-2">•</span>
                                    <span>Purifica el agua de forma natural, dejando atrás sales y minerales.</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          )}

                          {activeCycleStage === "condensacion" && (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-[#8E9775]/15 text-[#8E9775] rounded-lg">
                                  <Globe className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#2C3E50] font-display">2. Condensación</h3>
                              </div>
                              
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                A medida que el aire húmedo y cálido se eleva, se enfría debido a la disminución de la presión atmosférica. Al enfriarse, el vapor alcanza su punto de rocío y se condensa sobre micropartículas flotantes (núcleos de condensación), formando nubes y niebla.
                              </p>

                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
                                <h4 className="text-xs font-semibold text-[#2C3E50]">Datos Clave:</h4>
                                <ul className="text-xs text-[#4A5568] space-y-2">
                                  <li className="flex items-start">
                                    <span className="text-[#8E9775] mr-2">•</span>
                                    <span>Las nubes están compuestas por miles de millones de microgotas líquidas o cristales de hielo suspendidos.</span>
                                  </li>
                                  <li className="flex items-start">
                                    <span className="text-[#8E9775] mr-2">•</span>
                                    <span><strong>Liberación de calor latente:</strong> El proceso de condensación devuelve enormes cantidades de calor a la atmósfera superior, impulsando borrascas y huracanes.</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          )}

                          {activeCycleStage === "precipitacion" && (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-[#E1EEFF] text-[#5A8DCC] rounded-lg">
                                  <CloudRain className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#2C3E50] font-display">3. Precipitación</h3>
                              </div>
                              
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                Cuando las microgotas colisionan entre sí (coalescencia), aumentan de tamaño y peso. Al superar la resistencia del aire y el soporte de las corrientes ascendentes, la gravedad las precipita en forma de lluvia, nieve, aguanieve o granizo.
                              </p>

                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
                                <h4 className="text-xs font-semibold text-[#2C3E50]">Datos Clave:</h4>
                                <ul className="text-xs text-[#4A5568] space-y-2">
                                  <li className="flex items-start">
                                    <span className="text-[#5A8DCC] mr-2">•</span>
                                    <span>Una gota de lluvia promedio contiene millones de veces más agua que una microgota de nube.</span>
                                  </li>
                                  <li className="flex items-start">
                                    <span className="text-[#5A8DCC] mr-2">•</span>
                                    <span>Es la única vía física de retorno del agua dulce atmosférica a la superficie sólida y líquida terrestre.</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          )}

                          {activeCycleStage === "infiltracion" && (
                            <div className="space-y-4">
                              <div className="flex items-center space-x-3">
                                <div className="p-2 bg-[#8E9775]/15 text-[#8E9775] rounded-lg">
                                  <Sprout className="w-5 h-5" />
                                </div>
                                <h3 className="text-xl font-bold text-[#2C3E50] font-display">4. Infiltración, Escorrentía y Flujo</h3>
                              </div>
                              
                              <p className="text-sm text-[#4A5568] leading-relaxed">
                                Al tocar tierra firme, el agua puede infiltrarse en el subsuelo alimentando los acuíferos profundos, ser absorbida por las raíces de la vegetación, o fluir superficialmente (escorrentía) por gravedad formando ríos y arroyos que devuelven el agua al océano.
                              </p>

                              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] space-y-3">
                                <h4 className="text-xs font-semibold text-[#2C3E50]">Datos Clave:</h4>
                                <ul className="text-xs text-[#4A5568] space-y-2">
                                  <li className="flex items-start">
                                    <span className="text-[#8E9775] mr-2">•</span>
                                    <span><strong>Acuíferos subterráneos:</strong> Albergan el 96% del agua líquida no salada del planeta. Su recarga es extremadamente lenta (siglos).</span>
                                  </li>
                                  <li className="flex items-start">
                                    <span className="text-[#8E9775] mr-2">•</span>
                                    <span><strong>Escorrentía superficial:</strong> Modela el relieve geográfico erosionando rocas y transportando sedimentos vitales para los ecosistemas costeros.</span>
                                  </li>
                                </ul>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      </AnimatePresence>

                      <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                        <span>Fuerzas Gobernantes:</span>
                        <span className="font-mono text-sky-400 font-semibold">Gravedad y Radiación Solar</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 3: GLOBAL DISTRIBUTION */}
              {currentSlide === 3 && (
                <div id="slide-3" className="space-y-6 py-4">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="text-xs font-mono text-[#5A8DCC] uppercase tracking-widest font-bold">La Geografía del Agua Terrestre</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-[#2C3E50] tracking-tight">La Paradoja de la Abundancia</h2>
                    <p className="text-sm md:text-base text-[#4A5568]">
                      Aunque somos un planeta cubierto de agua, el porcentaje disponible para consumo humano directo e inmediato es asombrosamente desigual y minúsculo.
                    </p>
                  </div>

                  {/* Tab Switcher - Premium Silicon Valley Design */}
                  <div className="flex justify-center">
                    <div className="inline-flex bg-[#F1F5F9] p-1 rounded-xl border border-[#E2E8F0]">
                      <button
                        onClick={() => setSlide3View("distribution")}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center space-x-2 ${
                          slide3View === "distribution"
                            ? "bg-white text-[#2C3E50] shadow-sm font-bold"
                            : "text-[#718096] hover:text-[#2C3E50]"
                        }`}
                      >
                        <Waves className="w-4 h-4 text-[#5A8DCC]" />
                        <span>Desglose Global de Agua</span>
                      </button>
                      <button
                        onClick={() => setSlide3View("stress")}
                        className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer flex items-center space-x-2 ${
                          slide3View === "stress"
                            ? "bg-white text-[#2C3E50] shadow-sm font-bold"
                            : "text-[#718096] hover:text-[#2C3E50]"
                        }`}
                      >
                        <Globe className="w-4 h-4 text-[#8E9775]" />
                        <span>Estrés Hídrico por Continente</span>
                      </button>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {slide3View === "distribution" ? (
                      <motion.div
                        key="distribution"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2"
                      >
                        {/* Left Column - Custom visual interactive breakdown chart */}
                        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-6 shadow-sm">
                          <div className="flex justify-between items-center">
                            <h3 className="text-base font-bold font-serif text-[#2C3E50]">Desglose del Agua Planetaria</h3>
                            <div className="flex space-x-1">
                              {["total", "fresh", "liquid"].map((cat) => (
                                <button
                                  key={cat}
                                  onClick={() => setActiveDistCategory(cat)}
                                  className={`px-3 py-1 rounded-lg text-[10px] font-mono transition-all uppercase border ${
                                    activeDistCategory === cat
                                      ? "bg-[#E1EEFF] text-[#5A8DCC] border-[#5A8DCC] font-bold"
                                      : "bg-[#F8FAFC] text-[#718096] border-[#E2E8F0] hover:bg-[#E2E8F0] hover:text-[#2C3E50]"
                                  }`}
                                >
                                  {cat === "total" ? "Nivel 1" : cat === "fresh" ? "Nivel 2" : "Nivel 3"}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-5">
                            <p className="text-xs text-[#718096] font-medium transition-colors duration-300">
                              {DIST_DATA[activeDistCategory].title}
                            </p>

                            <div className="space-y-4">
                              {DIST_DATA[activeDistCategory].items.map((item, idx) => (
                                <div key={idx} className="space-y-2">
                                  <div className="flex justify-between text-xs font-bold text-[#2C3E50]">
                                    <span>{item.label}</span>
                                    <span className="text-[#5A8DCC]" style={{ color: item.color }}>
                                      {item.value}%
                                    </span>
                                  </div>
                                  <div className="h-4 bg-[#F1F5F9] rounded-lg overflow-hidden border border-[#E2E8F0]">
                                    <motion.div
                                      initial={{ width: 0 }}
                                      animate={{ 
                                        width: `${item.value}%`,
                                        backgroundColor: item.color
                                      }}
                                      transition={{ type: "spring", stiffness: 60, damping: 15 }}
                                      className="h-full"
                                      style={{
                                        opacity: item.opacity ?? 1,
                                      }}
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>

                            <AnimatePresence mode="wait">
                              <motion.div
                                key={activeDistCategory}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="bg-[#F8FAFC] p-3.5 rounded-xl text-xs text-[#4A5568] border border-[#E2E8F0]"
                              >
                                <span 
                                  className="font-bold mr-1"
                                  style={{ color: DIST_DATA[activeDistCategory].notePrefixColor }}
                                >
                                  {DIST_DATA[activeDistCategory].notePrefix}
                                </span>{" "}
                                {activeDistCategory === "liquid" ? (
                                  <>
                                    Los ríos (donde captamos casi todo el suministro público) representan menos de una centésima de toda el agua superficial líquida, equivalente al <strong className="text-[#5A8DCC]">0.0001%</strong> de toda el agua de la Tierra.
                                  </>
                                ) : (
                                  DIST_DATA[activeDistCategory].note
                                )}
                              </motion.div>
                            </AnimatePresence>
                          </div>
                        </div>

                        {/* Right Column - Conceptual Explanations cards */}
                        <div className="lg:col-span-5 space-y-4">
                          <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl shadow-sm space-y-3">
                            <div className="flex items-center space-x-2 text-[#5A8DCC]">
                              <Globe className="w-5 h-5" />
                              <h4 className="font-serif font-bold text-[#2C3E50] text-sm">El Planeta Azul Deshidratado</h4>
                            </div>
                            <p className="text-xs text-[#4A5568] leading-relaxed">
                              La gran paradoja terrestre: vivimos rodeados de océanos masivos pero sufrimos sequías extremas. Desalinizar el agua de mar sigue requiriendo altísimas cantidades de energía, lo que limita su viabilidad a gran escala en países vulnerables.
                            </p>
                          </div>

                          <div className="bg-white border border-[#E2E8F0] p-5 rounded-xl shadow-sm space-y-3">
                            <div className="flex items-center space-x-2 text-[#8E9775]">
                              <Info className="w-5 h-5" />
                              <h4 className="font-serif font-bold text-[#2C3E50] text-sm">Acuíferos: Reservas de Emergencia</h4>
                            </div>
                            <p className="text-xs text-[#4A5568] leading-relaxed">
                              El agua subterránea constituye la principal red de seguridad para la agricultura en tiempos de sequía extrema. Sin embargo, su extracción excesiva debido al bombeo con pozos no autorizados supera la tasa de recarga natural en casi todos los continentes.
                            </p>
                          </div>

                          <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl flex items-start space-x-3 shadow-sm">
                            <AlertCircle className="w-5 h-5 text-[#5A8DCC] shrink-0 mt-0.5" />
                            <div className="space-y-1">
                               <p className="text-xs font-semibold text-[#2C3E50]">Prueba interactiva de distribución:</p>
                               <p className="text-[11px] text-[#718096]">
                                Navega entre los niveles utilizando las pestañas superiores del gráfico para apreciar el asombroso embudo de disponibilidad.
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="stress"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.3 }}
                        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2"
                      >
                        {/* Left Column - Interactive SVG Map (Visual Placeholder of highest fidelity) */}
                        <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
                          <div className="space-y-1">
                            <h3 className="text-base font-bold font-serif text-[#2C3E50]">Mapa Interactivo de Estrés Hídrico</h3>
                            <p className="text-xs text-[#718096]">
                              Selecciona un continente en el planisferio o usa los botones de abajo para diagnosticar los niveles de escasez.
                            </p>
                          </div>

                          {/* Cartographic Canvas with Lat/Long grid lines */}
                          <div className="relative bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] overflow-hidden p-2">
                            <svg viewBox="0 0 700 370" className="w-full h-auto">
                              {/* Grid lines */}
                              <g opacity="0.06" stroke="#2C3E50" strokeWidth="1">
                                <line x1="0" y1="92" x2="700" y2="92" strokeDasharray="4 4" />
                                <line x1="0" y1="185" x2="700" y2="185" />
                                <line x1="0" y1="277" x2="700" y2="277" strokeDasharray="4 4" />
                                <line x1="116" y1="0" x2="116" y2="370" strokeDasharray="4 4" />
                                <line x1="233" y1="0" x2="233" y2="370" strokeDasharray="4 4" />
                                <line x1="350" y1="0" x2="350" y2="370" />
                                <line x1="466" y1="0" x2="466" y2="370" strokeDasharray="4 4" />
                                <line x1="583" y1="0" x2="583" y2="370" strokeDasharray="4 4" />
                              </g>

                              {/* Interactive Continents */}
                              {/* 1. North America */}
                              <g 
                                onClick={() => setSelectedContinent("north_america")}
                                className="cursor-pointer group"
                              >
                                <motion.path
                                  d="M 110,60 C 140,55 180,55 220,90 C 240,110 240,130 220,150 C 200,165 170,160 140,140 C 110,120 90,95 110,60 Z"
                                  animate={{
                                    fill: selectedContinent === "north_america" ? CONTINENT_DATA.north_america.stressColor : "#E2E8F0",
                                    stroke: selectedContinent === "north_america" ? "#2C3E50" : "#CBD5E1",
                                    fillOpacity: selectedContinent === "north_america" ? 0.9 : 0.6
                                  }}
                                  whileHover={{ scale: 1.01 }}
                                  transition={{ duration: 0.2 }}
                                />
                                <circle cx={205} cy={115} r="5" fill="#C94A4A" opacity="0.3" className="animate-ping" />
                                <circle cx={205} cy={115} r="3" fill="#C94A4A" />
                                <text x={160} y={105} fill={selectedContinent === "north_america" ? "#FFFFFF" : "#4A5568"} className="text-[10px] font-mono font-bold select-none pointer-events-none" textAnchor="middle">
                                  N. América
                                </text>
                              </g>

                              {/* 2. South America */}
                              <g 
                                onClick={() => setSelectedContinent("south_america")}
                                className="cursor-pointer group"
                              >
                                <motion.path
                                  d="M 180,170 C 210,185 240,215 230,250 C 210,310 190,340 180,350 C 170,340 160,290 155,240 C 150,195 165,180 180,170 Z"
                                  animate={{
                                    fill: selectedContinent === "south_america" ? CONTINENT_DATA.south_america.stressColor : "#E2E8F0",
                                    stroke: selectedContinent === "south_america" ? "#2C3E50" : "#CBD5E1",
                                    fillOpacity: selectedContinent === "south_america" ? 0.9 : 0.6
                                  }}
                                  whileHover={{ scale: 1.01 }}
                                  transition={{ duration: 0.2 }}
                                />
                                <circle cx={185} cy={220} r="5" fill="#E28743" opacity="0.3" className="animate-ping" />
                                <circle cx={185} cy={220} r="3" fill="#E28743" />
                                <text x={185} y={260} fill={selectedContinent === "south_america" ? "#FFFFFF" : "#4A5568"} className="text-[10px] font-mono font-bold select-none pointer-events-none" textAnchor="middle">
                                  S. América
                                </text>
                              </g>

                              {/* 3. Europe */}
                              <g 
                                onClick={() => setSelectedContinent("europa")}
                                className="cursor-pointer group"
                              >
                                <motion.path
                                  d="M 330,70 C 370,60 410,65 425,90 C 430,110 410,130 380,135 C 360,135 340,110 330,70 Z"
                                  animate={{
                                    fill: selectedContinent === "europa" ? CONTINENT_DATA.europa.stressColor : "#E2E8F0",
                                    stroke: selectedContinent === "europa" ? "#2C3E50" : "#CBD5E1",
                                    fillOpacity: selectedContinent === "europa" ? 0.9 : 0.6
                                  }}
                                  whileHover={{ scale: 1.01 }}
                                  transition={{ duration: 0.2 }}
                                />
                                <circle cx={380} cy={110} r="5" fill="#C94A4A" opacity="0.3" className="animate-ping" />
                                <circle cx={380} cy={110} r="3" fill="#C94A4A" />
                                <text x={375} y={100} fill={selectedContinent === "europa" ? "#FFFFFF" : "#4A5568"} className="text-[10px] font-mono font-bold select-none pointer-events-none" textAnchor="middle">
                                  Europa
                                </text>
                              </g>

                              {/* 4. Africa */}
                              <g 
                                onClick={() => setSelectedContinent("africa")}
                                className="cursor-pointer group"
                              >
                                <motion.path
                                  d="M 345,155 C 390,145 440,145 455,185 C 455,225 435,275 410,310 C 395,330 385,300 380,260 C 375,220 345,210 345,155 Z"
                                  animate={{
                                    fill: selectedContinent === "africa" ? CONTINENT_DATA.africa.stressColor : "#E2E8F0",
                                    stroke: selectedContinent === "africa" ? "#2C3E50" : "#CBD5E1",
                                    fillOpacity: selectedContinent === "africa" ? 0.9 : 0.6
                                  }}
                                  whileHover={{ scale: 1.01 }}
                                  transition={{ duration: 0.2 }}
                                />
                                <circle cx={400} cy={180} r="5" fill="#C94A4A" opacity="0.3" className="animate-ping" />
                                <circle cx={400} cy={180} r="3" fill="#C94A4A" />
                                <text x={400} y={230} fill={selectedContinent === "africa" ? "#FFFFFF" : "#4A5568"} className="text-[10px] font-mono font-bold select-none pointer-events-none" textAnchor="middle">
                                  África
                                </text>
                              </g>

                              {/* 5. Asia */}
                              <g 
                                onClick={() => setSelectedContinent("asia")}
                                className="cursor-pointer group"
                              >
                                <motion.path
                                  d="M 430,80 C 490,65 590,65 620,110 C 625,145 590,195 540,205 C 490,205 470,180 435,130 C 415,100 420,90 430,80 Z"
                                  animate={{
                                    fill: selectedContinent === "asia" ? CONTINENT_DATA.asia.stressColor : "#E2E8F0",
                                    stroke: selectedContinent === "asia" ? "#2C3E50" : "#CBD5E1",
                                    fillOpacity: selectedContinent === "asia" ? 0.9 : 0.6
                                  }}
                                  whileHover={{ scale: 1.01 }}
                                  transition={{ duration: 0.2 }}
                                />
                                <circle cx={510} cy={150} r="5" fill="#C94A4A" opacity="0.3" className="animate-ping" />
                                <circle cx={510} cy={150} r="3" fill="#C94A4A" />
                                <text x={520} y={130} fill={selectedContinent === "asia" ? "#FFFFFF" : "#4A5568"} className="text-[10px] font-mono font-bold select-none pointer-events-none" textAnchor="middle">
                                  Asia
                                </text>
                              </g>

                              {/* 6. Oceania */}
                              <g 
                                onClick={() => setSelectedContinent("oceania")}
                                className="cursor-pointer group"
                              >
                                <motion.path
                                  d="M 550,250 C 590,240 625,245 635,275 C 635,305 595,310 565,300 C 550,290 540,270 550,250 Z"
                                  animate={{
                                    fill: selectedContinent === "oceania" ? CONTINENT_DATA.oceania.stressColor : "#E2E8F0",
                                    stroke: selectedContinent === "oceania" ? "#2C3E50" : "#CBD5E1",
                                    fillOpacity: selectedContinent === "oceania" ? 0.9 : 0.6
                                  }}
                                  whileHover={{ scale: 1.01 }}
                                  transition={{ duration: 0.2 }}
                                />
                                <circle cx={590} cy={275} r="5" fill="#E28743" opacity="0.3" className="animate-ping" />
                                <circle cx={590} cy={275} r="3" fill="#E28743" />
                                <text x={585} y={285} fill={selectedContinent === "oceania" ? "#FFFFFF" : "#4A5568"} className="text-[10px] font-mono font-bold select-none pointer-events-none" textAnchor="middle">
                                  Oceanía
                                </text>
                              </g>
                            </svg>
                          </div>

                          {/* Continent Quick Selection Chips */}
                          <div className="flex flex-wrap gap-1.5 justify-center pt-2">
                            {Object.keys(CONTINENT_DATA).map((key) => (
                              <button
                                key={key}
                                onClick={() => setSelectedContinent(key)}
                                className={`px-2.5 py-1 rounded-lg text-[10px] font-mono transition-all uppercase border ${
                                  selectedContinent === key
                                    ? "bg-slate-800 text-white border-slate-800 font-bold"
                                    : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-800"
                                }`}
                              >
                                {CONTINENT_DATA[key].name}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Right Column - Interactive Technical Data Panel */}
                        <div className="lg:col-span-5 bg-white border border-[#E2E8F0] p-6 rounded-2xl shadow-sm space-y-5 h-full flex flex-col justify-between">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={selectedContinent}
                              initial={{ opacity: 0, x: 15 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -15 }}
                              transition={{ duration: 0.25 }}
                              className="space-y-4"
                            >
                              {/* Header & Stress Badge */}
                              <div className="flex justify-between items-start">
                                <div className="space-y-0.5">
                                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#718096]">Análisis Regional</span>
                                  <h3 className="text-xl font-serif font-bold text-[#2C3E50]">
                                    {CONTINENT_DATA[selectedContinent].name}
                                  </h3>
                                </div>
                                <span className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-full uppercase border ${CONTINENT_DATA[selectedContinent].stressBg}`}>
                                  Estrés: {CONTINENT_DATA[selectedContinent].stressLevel}
                                </span>
                              </div>

                              {/* Progress bar extractor meter */}
                              <div className="space-y-1.5">
                                <div className="flex justify-between text-xs">
                                  <span className="font-medium text-[#4A5568]">Demanda vs Disponibilidad</span>
                                  <span className="font-bold" style={{ color: CONTINENT_DATA[selectedContinent].stressColor }}>
                                    {CONTINENT_DATA[selectedContinent].stressPercent}%
                                  </span>
                                </div>
                                <div className="h-2.5 bg-[#F1F5F9] rounded-full overflow-hidden border border-[#E2E8F0]">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ 
                                      width: `${CONTINENT_DATA[selectedContinent].stressPercent}%`,
                                      backgroundColor: CONTINENT_DATA[selectedContinent].stressColor
                                    }}
                                    transition={{ type: "spring", stiffness: 80 }}
                                    className="h-full rounded-full"
                                  />
                                </div>
                                <p className="text-[10px] text-[#718096] leading-relaxed">
                                  Este medidor representa el porcentaje de agua dulce disponible que es extraída anualmente por actividades humanas.
                                </p>
                              </div>

                              {/* Bento Micro-Metrics Grid */}
                              <div className="grid grid-cols-2 gap-3">
                                <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl space-y-1">
                                  <span className="text-[9px] font-mono uppercase text-[#718096] block">Disponibilidad</span>
                                  <p className="text-sm font-bold text-[#2C3E50]">
                                    {CONTINENT_DATA[selectedContinent].availability}
                                  </p>
                                  <span className="text-[9px] text-[#A0AEC0] block">per cápita / año</span>
                                </div>
                                <div className="bg-[#F8FAFC] border border-[#E2E8F0] p-3 rounded-xl space-y-1">
                                  <span className="text-[9px] font-mono uppercase text-[#718096] block">En Alto Riesgo</span>
                                  <p className="text-sm font-bold text-[#2C3E50]">
                                    {CONTINENT_DATA[selectedContinent].populationNoAccess}
                                  </p>
                                  <span className="text-[9px] text-[#A0AEC0] block">población vulnerable</span>
                                </div>
                              </div>

                              {/* Descriptive analysis */}
                              <p className="text-xs text-[#4A5568] leading-relaxed">
                                {CONTINENT_DATA[selectedContinent].description}
                              </p>

                              {/* Regional Hotspots (Critical Zones) */}
                              <div className="space-y-2">
                                <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#2C3E50] font-bold">Focos de Crisis Críticos:</h4>
                                <div className="flex flex-wrap gap-1.5">
                                  {CONTINENT_DATA[selectedContinent].hotspots.map((hotspot, i) => (
                                    <span key={i} className="px-2 py-0.5 bg-[#F1F5F9] border border-[#E2E8F0] text-[#4A5568] text-[10px] rounded-md font-medium">
                                      ⚠️ {hotspot}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Use division bars */}
                              <div className="space-y-2 pt-1">
                                <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#2C3E50] font-bold">Distribución del Consumo por Sector:</h4>
                                <div className="space-y-1.5">
                                  {CONTINENT_DATA[selectedContinent].metrics.map((metric, i) => (
                                    <div key={i} className="flex items-center justify-between text-[11px]">
                                      <div className="flex items-center space-x-2">
                                        <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: metric.color }} />
                                        <span className="text-[#4A5568]">{metric.label}</span>
                                      </div>
                                      <span className="font-bold text-[#2C3E50]">{metric.value}%</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* SLIDE 4: WATER FOOTPRINT CALCULATOR */}
              {currentSlide === 4 && (
                <div id="slide-4" className="space-y-6 py-4">
                  <div className="text-center max-w-2xl mx-auto space-y-2">
                    <span className="text-xs font-mono text-[#5A8DCC] uppercase tracking-widest font-bold">Consumo invisible y virtual</span>
                    <h2 className="text-3xl md:text-4xl font-serif text-[#2C3E50] tracking-tight">Nuestra Huella Invisible</h2>
                    <p className="text-sm md:text-base text-[#4A5568]">
                      ¿Sabías que el agua que bebes y usas para asearte representa solo el 5% de tu consumo real? El 95% restante es agua virtual oculta en tus alimentos y ropa.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
                    {/* Left - Interactive Form Sliders */}
                    <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-6 shadow-sm">
                      <h3 className="text-base font-bold font-serif text-[#2C3E50] flex items-center">
                        <Calculator className="w-5 h-5 mr-2 text-[#5A8DCC]" />
                        Calculadora de Huella Hídrica
                      </h3>

                      <div className="space-y-4">
                        {/* 1. Shower time */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-[#4A5568]">Ducha Diaria (Duración):</span>
                            <span className="text-[#5A8DCC] font-mono font-bold">{calcInputs.showerTime} minutos</span>
                          </div>
                          <input
                            type="range"
                            min="2"
                            max="30"
                            value={calcInputs.showerTime}
                            onChange={(e) => setCalcInputs({ ...calcInputs, showerTime: parseInt(e.target.value) })}
                            className="w-full h-1.5 bg-[#F1F5F9] rounded-lg appearance-none cursor-pointer accent-[#5A8DCC] border border-[#E2E8F0]"
                          />
                          <div className="flex justify-between text-[10px] text-[#718096] font-mono">
                            <span>Sostenible (5 min)</span>
                            <span>Crítico (30 min)</span>
                          </div>
                        </div>

                        {/* 2. Diet Type */}
                        <div className="space-y-2">
                          <label className="text-xs text-[#4A5568] block">Tu Estilo de Dieta (Consumo virtual):</label>
                          <select
                            value={calcInputs.dietType}
                            onChange={(e) => setCalcInputs({ ...calcInputs, dietType: e.target.value })}
                            className="w-full bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-3 text-xs text-[#2C3E50] outline-none focus:border-[#5A8DCC] transition-colors cursor-pointer"
                          >
                            <option value="vegan">Vegana estricta (~900k L/año)</option>
                            <option value="vegetarian">Vegetariana (~1.2M L/año)</option>
                            <option value="omnivore-moderate">Omnívora moderada (~1.8M L/año)</option>
                            <option value="omnivore-heavy">Omnívora alta en carnes rojas (~2.6M L/año)</option>
                          </select>
                        </div>

                        {/* 3. Coffee consumption */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-[#4A5568]">Café Consumido (Tazas diarias):</span>
                            <span className="text-[#5A8DCC] font-mono font-bold">{calcInputs.coffeeCups} tazas</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="8"
                            value={calcInputs.coffeeCups}
                            onChange={(e) => setCalcInputs({ ...calcInputs, coffeeCups: parseInt(e.target.value) })}
                            className="w-full h-1.5 bg-[#F1F5F9] rounded-lg appearance-none cursor-pointer accent-[#5A8DCC] border border-[#E2E8F0]"
                          />
                          <div className="flex justify-between text-[10px] text-[#718096] font-mono">
                            <span>0 tazas</span>
                            <span>Amante del café (8 tazas)</span>
                          </div>
                        </div>

                        {/* 4. Clothes items */}
                        <div className="space-y-2">
                          <div className="flex justify-between text-xs">
                            <span className="text-[#4A5568]">Ropa Nueva Comprada (Artículos al mes):</span>
                            <span className="text-[#5A8DCC] font-mono font-bold">{calcInputs.clothesItems} artículos</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="10"
                            value={calcInputs.clothesItems}
                            onChange={(e) => setCalcInputs({ ...calcInputs, clothesItems: parseInt(e.target.value) })}
                            className="w-full h-1.5 bg-[#F1F5F9] rounded-lg appearance-none cursor-pointer accent-[#5A8DCC] border border-[#E2E8F0]"
                          />
                          <div className="flex justify-between text-[10px] text-[#718096] font-mono">
                            <span>Moda Lenta (0)</span>
                            <span>Moda Rápida (10)</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right - Results visualizer */}
                    <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-6 shadow-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs text-[#718096] font-mono">Tu huella hídrica estimada es de:</p>
                          <h3 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#5A8DCC] to-[#8E9775] font-serif">
                            {totalFootprint.toLocaleString("es-ES")} <span className="text-sm font-sans font-normal text-[#4A5568]">litros de agua al año</span>
                          </h3>
                        </div>
                        <div className="px-3 py-1 bg-[#E1EEFF] text-[#5A8DCC] border border-[#5A8DCC]/30 rounded-lg text-xs font-mono font-bold">
                          {Math.round(totalFootprint / 2500000 * 100)}% de la media
                        </div>
                      </div>

                      {/* Visual breakdown bars */}
                      <div className="space-y-4 bg-[#F8FAFC] p-4 rounded-xl border border-[#E2E8F0] shadow-inner">
                        <h4 className="text-xs font-semibold text-[#2C3E50]">Análisis Detallado (Litros por Año):</h4>
                        
                        {/* Shower (Direct) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-[#4A5568]">
                            <span>Ducha Diaria (Uso Directo)</span>
                            <span className="font-bold text-[#5A8DCC]">{directShower.toLocaleString("es-ES")} L</span>
                          </div>
                          <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div className="h-full bg-[#5A8DCC]" style={{ width: `${Math.min(100, (directShower / totalFootprint) * 100)}%` }} />
                          </div>
                        </div>

                        {/* Diet (Indirect) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-[#4A5568]">
                            <span>Alimentos consumidos (Virtual indirecto)</span>
                            <span className="font-bold text-[#8E9775]">{indirectDiet.toLocaleString("es-ES")} L</span>
                          </div>
                          <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div className="h-full bg-[#8E9775]" style={{ width: `${Math.min(100, (indirectDiet / totalFootprint) * 100)}%` }} />
                          </div>
                        </div>

                        {/* Coffee (Indirect) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-[#4A5568]">
                            <span>Café diario (Virtual indirecto)</span>
                            <span className="font-bold text-[#C4A484]">{indirectCoffee.toLocaleString("es-ES")} L</span>
                          </div>
                          <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div className="h-full bg-[#C4A484]" style={{ width: `${Math.min(100, (indirectCoffee / totalFootprint) * 100)}%` }} />
                          </div>
                        </div>

                        {/* Clothes (Indirect) */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-mono text-[#4A5568]">
                            <span>Compras de Ropa (Virtual indirecto)</span>
                            <span className="font-bold text-[#5A8DCC]/70">{indirectClothes.toLocaleString("es-ES")} L</span>
                          </div>
                          <div className="h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                            <div className="h-full bg-[#5A8DCC]/70" style={{ width: `${Math.min(100, (indirectClothes / totalFootprint) * 100)}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Educational Equivalent Block */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 bg-white border border-[#E2E8F0] rounded-xl space-y-1 shadow-sm">
                          <p className="text-[10px] text-[#718096] font-semibold uppercase tracking-wider">Equivalencia Física:</p>
                          <p className="text-sm font-bold text-[#2C3E50]">
                            ≈ {Math.round(totalFootprint / 2500000 * 10) / 10} Albercas Olímpicas
                          </p>
                          <p className="text-[11px] text-[#718096] leading-normal">
                            Una alberca olímpica promedio contiene 2.5 millones de litros de agua dulce.
                          </p>
                        </div>

                        <div className="p-4 bg-white border border-[#E2E8F0] rounded-xl space-y-1 shadow-sm">
                          <p className="text-[10px] text-[#718096] font-semibold uppercase tracking-wider">Plan de Acción Sugerido:</p>
                          <p className="text-xs text-[#5A8DCC] font-semibold flex items-center">
                            <Sprout className="w-3.5 h-3.5 mr-1" />
                            {calcInputs.dietType === "omnivore-heavy"
                              ? "Prueba un Lunes sin Carne para ahorrar"
                              : "Tu consumo de ropa es clave, prefiere"}
                          </p>
                          <p className="text-[11px] text-[#4A5568] leading-normal">
                            {calcInputs.dietType === "omnivore-heavy"
                              ? "Disminuir un 20% el consumo de carnes rojas reduce tu huella virtual en 300,000 litros al año."
                              : "Cada camiseta menos que compres ahorra 2,500 litros de agua virtual dulce."}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* SLIDE 5: CHAT WITH GEMINI AI */}
              {currentSlide === 5 && (
                <div id="slide-5" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch py-4">
                  <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2 text-[#5A8DCC]">
                        <Sparkles className="w-5 h-5" />
                        <h3 className="font-serif font-bold text-[#2C3E50] text-lg">Pregúntale a La Hidrosfera</h3>
                      </div>
                      <p className="text-xs text-[#4A5568] leading-relaxed">
                        Este espacio utiliza el modelo <strong className="text-[#5A8DCC] font-bold">gemini-3.5-flash</strong> configurado como un experto en ciencias ambientales e hidrología. Puedes hacer preguntas personalizadas o hacer clic en las sugerencias preestablecidas para iniciar una conversación instantánea.
                      </p>
                    </div>

                    {/* Preset Buttons */}
                    <div className="space-y-2 pt-2">
                      <p className="text-[10px] font-mono text-[#718096] uppercase tracking-widest">Preguntas Frecuentes Sugeridas:</p>
                      {PRESET_QUESTIONS.map((question, qIdx) => (
                        <button
                          key={qIdx}
                          onClick={() => handleSendChatMessage(question)}
                          disabled={isChatLoading}
                          className="w-full text-left p-3 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#4A5568] hover:text-[#2C3E50] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-between shadow-sm"
                        >
                          <span>{question}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#5A8DCC] shrink-0 ml-2" />
                        </button>
                      ))}
                    </div>

                    <div className="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[10px] font-mono text-[#718096]">
                      Soporte de Inteligencia Artificial conectado con rigor de ingeniería académica de Harvard/MIT.
                    </div>
                  </div>

                  {/* Right Panel - Real Live Chat interface */}
                  <div className="lg:col-span-8 bg-white border border-[#E2E8F0] rounded-2xl flex flex-col h-[480px] overflow-hidden shadow-sm">
                    
                    {/* Chat header */}
                    <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#8E9775] animate-pulse" />
                        <span className="text-xs font-mono font-bold text-[#8E9775]">Asistente Virtual Activo</span>
                      </div>
                      <button
                        onClick={() => setChatMessages([
                          {
                            role: "model",
                            content: "¡Hola! Soy La Hidrosfera, tu guía interactiva sobre la ciencia del agua. Pregúntame sobre sus propiedades físicas únicas, el ciclo del agua, la huella hídrica o cómo conservarla. ¿Por dónde te gustaría empezar?",
                          }
                        ])}
                        className="px-2.5 py-1 text-[10px] font-mono bg-white border border-[#E2E8F0] rounded-lg text-[#718096] hover:text-[#2C3E50] hover:bg-[#F1F5F9] transition-all cursor-pointer flex items-center space-x-1"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Reiniciar</span>
                      </button>
                    </div>

                    {/* Messages Scroll Area */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                      {chatMessages.map((msg, idx) => (
                        <div
                          key={idx}
                          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed border shadow-sm ${
                              msg.role === "user"
                                ? "bg-[#E1EEFF] border-[#5A8DCC]/30 text-[#2C3E50]"
                                : "bg-[#F8FAFC] border-[#E2E8F0] text-[#4A5568]"
                            }`}
                          >
                            <p className="font-bold font-mono text-[9px] mb-1 uppercase tracking-widest text-[#718096]">
                              {msg.role === "user" ? "Tú" : "La Hidrosfera"}
                            </p>
                            <p className="whitespace-pre-line">{msg.content}</p>
                          </div>
                        </div>
                      ))}

                      {isChatLoading && (
                        <div className="flex justify-start">
                          <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-4 text-xs max-w-[85%] flex items-center space-x-2 shadow-sm">
                            <div className="flex space-x-1">
                              <span className="w-2 h-2 rounded-full bg-[#5A8DCC] animate-[bounce_1.4s_infinite_0s]" />
                              <span className="w-2 h-2 rounded-full bg-[#5A8DCC] animate-[bounce_1.4s_infinite_0.2s]" />
                              <span className="w-2 h-2 rounded-full bg-[#5A8DCC] animate-[bounce_1.4s_infinite_0.4s]" />
                            </div>
                            <span className="text-[#718096] font-mono text-[10px]">Analizando la hidrósfera...</span>
                          </div>
                        </div>
                      )}
                      <div ref={chatEndRef} />
                    </div>

                    {/* Chat Input Bar */}
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleSendChatMessage();
                      }}
                      className="p-4 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center space-x-3"
                    >
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        placeholder="Pregunta sobre la física, el ciclo o la conservación del agua..."
                        disabled={isChatLoading}
                        className="flex-1 bg-white border border-[#E2E8F0] rounded-xl p-3 text-xs text-[#2C3E50] placeholder-[#718096] outline-none focus:border-[#5A8DCC] transition-colors disabled:opacity-50"
                      />
                      <button
                        type="submit"
                        disabled={isChatLoading || !chatInput.trim()}
                        className="p-3 bg-[#5A8DCC] hover:bg-[#5A8DCC]/90 text-white rounded-xl shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>

                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* Slide Navigation controls */}
      <footer id="hydro-footer" className="mt-auto border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Navigation Dot Indicators */}
        <div className="flex items-center space-x-2 order-2 sm:order-1">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => goToSlide(idx)}
              title={slide.title}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentSlide === idx ? "w-8 bg-[#5A8DCC]" : "w-2.5 bg-[#E2E8F0] hover:bg-[#CBD5E0]"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center space-x-4 order-1 sm:order-2">
          {/* Back button */}
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="px-4 py-2 bg-white border border-[#E2E8F0] text-[#4A5568] hover:text-[#2C3E50] hover:bg-[#F1F5F9] rounded-xl text-xs font-semibold disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Anterior
          </button>

          {/* Progress label */}
          <span className="text-xs font-mono text-[#718096]">
            Diapositiva <span className="text-[#5A8DCC] font-bold">{currentSlide + 1}</span> de <span className="font-bold">{SLIDES.length}</span>
          </span>

          {/* Next/Finish button */}
          {currentSlide < SLIDES.length - 1 ? (
            <button
              onClick={nextSlide}
              className="px-4 py-2 bg-[#5A8DCC] hover:bg-[#5A8DCC]/90 text-white rounded-xl text-xs font-semibold transition-all flex items-center cursor-pointer shadow-sm"
            >
              Siguiente
              <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          ) : (
            <button
              onClick={() => goToSlide(0)}
              className="px-4 py-2 bg-gradient-to-r from-[#5A8DCC] to-[#8E9775] text-white rounded-xl text-xs font-semibold hover:opacity-90 transition-all flex items-center cursor-pointer shadow-sm"
            >
              Reiniciar Inicio
              <RefreshCw className="w-4.5 h-4.5 ml-1.5" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
