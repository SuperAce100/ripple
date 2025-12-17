"use client";

import ChatMessage from "@/components/chat/chat-message";
import ChatInput from "@/components/chat/chat-input";
import { DefaultChatTransport } from "ai";
import { motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Skeleton } from "@/components/ui/skeleton";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Chat() {
  const [input, setInput] = useState("");
  const isMobile = useIsMobile();
  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
      }),
    []
  );
  const { messages, sendMessage, status } = useChat({
    transport,
  });
  
  const isLoading = status === "submitted" || status === "streaming";

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }
    sendMessage({ text: trimmed });
    setInput("");
  };

  return (
    <div className="flex flex-col items-center justify-center h-full w-full gap-4 max-w-3xl mx-auto pb-8 px-3 sm:px-4 relative">
      <div className="flex flex-col w-full relative h-full">
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="p-2">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
                className="flex flex-col items-center justify-center h-[calc(100svh-12rem)] text-center"
              >
                <motion.h1 className="text-5xl sm:text-6xl md:text-8xl font-light sm:mr-8 md:mr-12 tracking-tight flex flex-row items-center">
                  <Image
                    src="/logo.png"
                    alt="Ripple"
                    width={isMobile ? 64 : 120}
                    height={isMobile ? 64 : 120}
                    className="rounded-full w-16 h-16 sm:w-20 sm:h-20 md:w-[120px] md:h-[120px]"
                  />
                  Ripple
                </motion.h1>
              </motion.div>
            ) : (
              <div className="flex flex-col gap-4 pb-24 sm:pb-16 pt-4">
                {messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
                ))}
                {isLoading && (
                  <div className="w-full text-base sm:text-lg relative flex flex-col gap-4 items-center justify-center">
                    <div className="w-full flex flex-col gap-3">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                      <Skeleton className="h-4 w-4/6" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      <motion.div
        initial={
          messages.length === 0
            ? { 
                y: isMobile ? "calc(-50svh + 80px)" : "calc(-50vh + 100px)", 
                x: isMobile ? 0 : "calc(55vw)", 
                opacity: 0, 
                width: isMobile ? "100%" : "40%" 
              }
            : { y: 0, opacity: 0, width: "0%" }
        }
        animate={{
          y: messages.length === 0 ? (isMobile ? "calc(-50svh + 80px)" : "calc(-50vh + 100px)") : 0,
          x: messages.length === 0 ? (isMobile ? 0 : "calc(10%)") : 0,
          width: messages.length === 0 ? (isMobile ? "100%" : "80%") : "100%",
          opacity: 1,
        }}
        transition={{
          duration: messages.length === 0 ? 0.8 : 0.3,
          delay: messages.length === 0 ? 0.5 : 0,
          ease: "easeInOut",
        }}
        className="absolute bottom-2 sm:bottom-4 left-0 right-0 w-full px-1 sm:px-0"
      >
        <ChatInput
          handleSubmit={handleSubmit}
          input={input}
          handleInputChange={handleInputChange}
          placeholder={messages.length === 0 ? "Ask anything" : "Ask a follow-up"}
        />
      </motion.div>
    </div>
  );
}
