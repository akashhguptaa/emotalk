"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Vapi from "@vapi-ai/web";
import { Mic, MicOff, X } from "lucide-react";

const VapiAgent = dynamic(() => Promise.resolve(VapiAgentComponent), {
  ssr: false,
});

interface VapiMessage {
  role: "user" | "assistant";
  text: string;
  timestamp: number;
}

const VapiAgentComponent = () => {
  const [vapi, setVapi] = useState<Vapi | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<
    Array<{ role: string; text: string }>
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const VAPI_CONFIG = {
    apiKey: process.env.NEXT_PUBLIC_VAPI_API_KEY || "",
    assistantId: process.env.NEXT_PUBLIC_VAPI_ASSISTANT_ID || "",
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [transcript]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const vapiInstance = new Vapi(VAPI_CONFIG.apiKey);
    setVapi(vapiInstance);

    // Event listeners
    vapiInstance.on("call-start", () => {
      console.log("Call started");
      setIsConnected(true);
      setIsLoading(false);
      setIsSidebarOpen(true);
    });

    vapiInstance.on("call-end", () => {
      console.log("Call ended");
      setIsConnected(false);
      setIsSpeaking(false);
      setIsSidebarOpen(false);
    });

    vapiInstance.on("speech-start", () => {
      console.log("Assistant started speaking");
      setIsSpeaking(true);
    });

    vapiInstance.on("speech-end", () => {
      console.log("Assistant stopped speaking");
      setIsSpeaking(false);
    });

    vapiInstance.on("message", (message: any) => {
      console.log("Message received:", message);
      if (message.type === "transcript") {
        setTranscript((prev) => [
          ...prev,
          {
            role: message.role,
            text: message.transcript,
          },
        ]);
      }
    });

    vapiInstance.on("error", (error: unknown) => {
      console.error("Vapi error:", error);
      setIsLoading(false);
    });

    return () => {
      vapiInstance?.stop();
    };
  }, []);

  const handleStartCall = () => {
    if (vapi) {
      setIsLoading(true);
      setTranscript([]);
      vapi.start(VAPI_CONFIG.assistantId);
    }
  };

  const handleEndCall = () => {
    if (vapi) {
      vapi.stop();
    }
  };

  const WaveAnimation = () => (
    <div className="flex items-center space-x-1">
      <div
        className="w-1 bg-purple-500 animate-pulse"
        style={{
          height: "20px",
          animationDelay: "0ms",
          animationDuration: "1000ms",
        }}
      ></div>
      <div
        className="w-1 bg-purple-500 animate-pulse"
        style={{
          height: "30px",
          animationDelay: "150ms",
          animationDuration: "1000ms",
        }}
      ></div>
      <div
        className="w-1 bg-purple-500 animate-pulse"
        style={{
          height: "25px",
          animationDelay: "300ms",
          animationDuration: "1000ms",
        }}
      ></div>
      <div
        className="w-1 bg-purple-500 animate-pulse"
        style={{
          height: "35px",
          animationDelay: "450ms",
          animationDuration: "1000ms",
        }}
      ></div>
      <div
        className="w-1 bg-purple-500 animate-pulse"
        style={{
          height: "20px",
          animationDelay: "600ms",
          animationDuration: "1000ms",
        }}
      ></div>
    </div>
  );

  return (
    <>
      {/* Main Button */}
      <button
        onClick={handleStartCall}
        disabled={isLoading || isConnected}
        className="group relative"
        aria-label="Start call with voice assistant"
      >
        {/* Main button container */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          {/* Glowing background effect */}
          {!isConnected && !isLoading && (
            <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-purple-300 to-purple-200 rounded-full blur-2xl opacity-50 group-hover:opacity-70 transition-opacity duration-300 animate-pulse"></div>
          )}

          {/* Main gradient button */}
          <div
            className={`relative w-24 h-24 rounded-full flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 ${
              isLoading
                ? "bg-gradient-to-br from-purple-400 to-purple-600"
                : isConnected
                ? "bg-gradient-to-br from-red-400 to-red-600"
                : "bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700 shadow-lg shadow-purple-500/50"
            }`}
          >
            {/* Mic icon */}
            {!isConnected && !isLoading && (
              <Mic
                className="w-12 h-12 text-white drop-shadow-lg"
                strokeWidth={1.5}
              />
            )}

            {/* Mic off when connected */}
            {isConnected && !isLoading && (
              <MicOff
                className="w-12 h-12 text-white drop-shadow-lg transition-transform group-hover:scale-110"
                strokeWidth={1.5}
              />
            )}

            {/* Loading animation */}
            {isLoading && (
              <div className="flex space-x-2">
                <div className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"></div>
                <div
                  className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"
                  style={{ animationDelay: "0.2s" }}
                ></div>
                <div
                  className="w-2.5 h-2.5 bg-white rounded-full animate-pulse"
                  style={{ animationDelay: "0.4s" }}
                ></div>
              </div>
            )}
          </div>
        </div>

        {/* Label */}
        <div className="mt-6 text-center">
          <p className="text-sm font-semibold text-black">
            {isConnected
              ? "Listening..."
              : isLoading
              ? "Connecting..."
              : "Talk to EmoTalk"}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Your mental health companion
          </p>
        </div>
      </button>

      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="fixed inset-y-0 right-0 w-96 bg-white shadow-2xl border-l border-gray-200 z-50 transform transition-transform duration-300 ease-in-out flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4 border-b border-purple-700 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    isSpeaking ? "bg-white animate-pulse" : "bg-green-300"
                  }`}
                />
                <span className="font-semibold text-white text-sm">
                  {isSpeaking ? "Assistant speaking..." : "Listening..."}
                </span>
                {isSpeaking && <WaveAnimation />}
              </div>
              <button
                onClick={handleEndCall}
                className="p-2 hover:bg-purple-700/50 rounded-full transition-colors duration-200"
                aria-label="Close"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {transcript.length === 0 ? (
              <p className="text-center text-gray-400 text-sm py-8">
                Start speaking to begin...
              </p>
            ) : (
              <div className="space-y-3">
                {transcript.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-2xl text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-purple-600 text-white rounded-br-sm"
                          : "bg-gray-200 text-gray-900 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 bg-white flex-shrink-0">
            <button
              onClick={handleEndCall}
              className="w-full px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <MicOff className="w-4 h-4" />
              End Call
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full bg-white overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000" />

      {/* Content */}
      <div className="relative z-10 h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-2xl mx-auto space-y-8">
          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-bold text-black leading-tight">
              Your Mental Health{" "}
              <span className="bg-gradient-to-r from-purple-500 to-purple-600 bg-clip-text text-transparent">
                Companion
              </span>
            </h1>
            <p className="text-xl text-gray-700 leading-relaxed">
              EmoTalk provides AI-powered emotional support and mental wellness
              guidance.
              <span className="text-purple-600 font-semibold">
                {" "}
                Talk freely.
              </span>{" "}
              <span className="text-purple-600 font-semibold">
                Feel supported.
              </span>
            </p>
          </div>

          {/* Vapi Agent Button */}
          <div className="flex justify-center pt-8">
            <VapiAgent />
          </div>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </section>
  );
}
