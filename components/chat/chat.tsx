"use client";

import ChatMessage from "@/components/chat/chat-message";
import ChatInput from "@/components/chat/chat-input";
import { DefaultChatTransport } from "ai";
import { motion } from "motion/react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Chat() {
  const [input, setInput] = useState("");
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
    <div className="flex flex-col items-center justify-center h-full w-full gap-4 max-w-3xl mx-auto pb-8 px-4 sm:px-6 md:px-0 relative">
      <div className="flex flex-col w-full relative h-full">
        <div className="flex-1 overflow-y-auto scrollbar-hide">
          <div className="p-2">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: "easeInOut" }}
                className="flex flex-col items-center justify-center h-[calc(100vh-12rem)] text-center px-4"
              >
                <motion.h1 className="text-4xl sm:text-6xl md:text-8xl font-light mr-4 sm:mr-8 md:mr-12 tracking-tight flex flex-row items-center">
                  <Image
                    src="/logo.png"
                    alt="Ripple"
                    width={120}
                    height={120}
                    className="rounded-full w-16 h-16 sm:w-20 sm:h-20 md:w-[120px] md:h-[120px]"
                  />
                  Ripple
                </motion.h1>
              </motion.div>
            ) : (
              <div className="flex flex-col gap-4 pb-12 pt-4">
                {messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
                ))}
                {isLoading && (
                  <div className="w-full text-sm sm:text-lg relative flex flex-col gap-3 sm:gap-4 items-center justify-center">
                    <div className="w-full flex flex-col gap-2 sm:gap-3">
                      <Skeleton className="h-3 sm:h-4 w-full" />
                      <Skeleton className="h-3 sm:h-4 w-5/6" />
                      <Skeleton className="h-3 sm:h-4 w-4/6" />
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
            ? { y: "calc(-50vh + 80px)", opacity: 0 }
            : { y: 0, opacity: 0 }
        }
        animate={{
          y: messages.length === 0 ? "calc(-50vh + 80px)" : 0,
          opacity: 1,
        }}
        transition={{
          duration: messages.length === 0 ? 0.8 : 0.3,
          delay: messages.length === 0 ? 0.5 : 0,
          ease: "easeInOut",
        }}
        className="absolute bottom-4 left-0 right-0 w-full px-4 sm:px-6 md:px-0"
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
