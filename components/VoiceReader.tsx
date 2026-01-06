"use client";

import { Volume2, VolumeX, Loader2 } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function VoiceReader({ pdfUrl }: { pdfUrl: string }) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [extractedText, setExtractedText] = useState<string>("");
  const [extractionError, setExtractionError] = useState<string>("");
  const textToRead = useRef("");
  const heartbeatRef = useRef<NodeJS.Timeout | null>(null);

  const chunkText = (text: string, chunkSize = 180) => {
    const chunks: string[] = [];
    let start = 0;

    while (start < text.length) {
      chunks.push(text.slice(start, start + chunkSize));
      start += chunkSize;
    }

    return chunks;
  };

  // 1. Pre-load voices and cleanup speech on unmount
  useEffect(() => {
    const loadVoices = () => window.speechSynthesis.getVoices();
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      window.speechSynthesis.cancel();
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
    };
  }, []);

  // 2. Extraction Logic
  useEffect(() => {
    let correctedUrl = pdfUrl;
    if (pdfUrl.startsWith('public/')) {
      correctedUrl = pdfUrl.replace('public/', '/');
    } else if (!pdfUrl.startsWith('/')) {
      correctedUrl = '/' + pdfUrl;
    }

    const extract = async () => {
      try {
        setIsLoading(true);
        setExtractionError("");

        const response = await fetch(correctedUrl);
        if (!response.ok) throw new Error(`File not found at ${correctedUrl}`);
        const data = await response.arrayBuffer();

        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

        const loadingTask = pdfjs.getDocument({ data });
        const pdf = await loadingTask.promise;
        
        let fullText = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          fullText += textContent.items.map((item: any) => item.str).join(" ") + " ";
        }

        if (!fullText.trim()) throw new Error("PDF is empty or an image.");

        const cleaned = fullText.replace(/\s+/g, " ").trim();
        console.log("EXTRACTED TEXT CHECK:", cleaned);
        setExtractedText(cleaned);
        textToRead.current = cleaned;
      } catch (err: any) {
        setExtractionError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (pdfUrl) extract();
  }, [pdfUrl]);

  // 3. Robust Speak Function
  const speak = () => {
    const synth = window.speechSynthesis;

    if (isSpeaking) {
      synth.cancel();
      if (heartbeatRef.current) clearInterval(heartbeatRef.current);
      setIsSpeaking(false);
      return;
    }

    const text = textToRead.current;
    if (!text) return;

    synth.cancel();

    const voices = synth.getVoices();
    const voice = voices.find(v => v.lang === "en-US") || voices[0];

    const chunks = chunkText(text);
    let index = 0;

    const speakNext = () => {
      if (index >= chunks.length) {
        setIsSpeaking(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.voice = voice;
      utterance.volume = 1;
      utterance.rate = 1;
      utterance.pitch = 1;

      utterance.onend = () => {
        index++;
        speakNext();
      };

      utterance.onerror = (e) => {
        console.error("Speech error:", e);
        setIsSpeaking(false);
      };

      synth.speak(utterance);
    };

    setIsSpeaking(true);
    speakNext();
  };

  const buttonDisabled = isLoading || !!extractionError;

  return (
    <div className="space-y-2">
      <button
        onClick={speak}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        disabled={buttonDisabled}
        className={`relative group overflow-hidden rounded-2xl transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-2xl ${buttonDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {/* Animated gradient background */}
        <div className={`absolute inset-0 bg-gradient-to-r transition-all duration-500 ${
          isSpeaking 
            ? 'from-emerald-500 via-teal-500 to-cyan-500 animate-pulse' 
            : 'from-green-600 via-emerald-600 to-teal-600'
        }`}>
          {/* Animated shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>

        {/* Glow effect */}
        <div className={`absolute -inset-1 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300 ${isSpeaking ? 'opacity-40 animate-pulse' : ''}`}></div>

        {/* Button content */}
        <div className="relative flex items-center gap-3 px-6 py-3.5 text-white font-medium">
          {/* Icon with animation */}
          <div className="relative">
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isSpeaking ? (
              <div className="relative">
                <Volume2 className="w-5 h-5 animate-pulse" />
                {/* Sound waves */}
                <div className="absolute -right-1 top-1/2 -translate-y-1/2">
                  <div className="flex gap-0.5">
                    <div className="w-0.5 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0ms' }}></div>
                    <div className="w-0.5 h-3 bg-white rounded-full animate-pulse" style={{ animationDelay: '150ms' }}></div>
                    <div className="w-0.5 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
                  </div>
                </div>
              </div>
            ) : (
              <Volume2 className={`w-5 h-5 transition-transform duration-300 ${isHovered ? 'scale-110' : ''}`} />
            )}
          </div>

          {/* Text */}
          <span className="text-sm">
            {isLoading ? 'Extracting PDF...' : 
             isSpeaking ? 'Stop Reading' : 
             'Read Aloud'}
          </span>

          {/* Animated arrow */}
          {!isSpeaking && !isLoading && (
            <svg 
              className={`w-4 h-4 transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          )}

          {/* Stop icon indicator */}
          {isSpeaking && (
            <VolumeX className="w-4 h-4 animate-pulse" />
          )}
        </div>

        {/* Ripple effect on click */}
        <div className="absolute inset-0 pointer-events-none">
          <div className={`absolute inset-0 bg-white rounded-2xl transition-opacity duration-300 ${isSpeaking ? 'opacity-10' : 'opacity-0'}`}></div>
        </div>
      </button>
      
      {extractionError && (
        <p className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-lg border border-red-200">
          ⚠️ {extractionError}
        </p>
      )}
      
      {extractedText && !isLoading && !extractionError && (
        <p className="text-xs text-emerald-600 font-medium flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          PDF loaded • Ready to read
        </p>
      )}
    </div>
  );
}