import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function ChatInput({ handleSubmit, input, handleInputChange, placeholder }: { handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void, input: string, handleInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void, placeholder: string }) {
  return (
    <form onSubmit={handleSubmit} className="flex flex-row items-center justify-center rounded-2xl sm:rounded-3xl w-full relative bg-background">
        <Input 
          name="prompt" 
          value={input} 
          onChange={handleInputChange} 
          className="w-full text-base sm:text-lg p-4 py-5 sm:p-6 sm:py-8 rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl shadow-primary/20 delay-75" 
          placeholder={placeholder} 
          autoComplete="off" 
        />
        <Button type="submit" size="icon" variant="ghost" className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 scale-125 sm:scale-150 text-primary">
            <Search className="w-4 h-4 text-primary" />
        </Button>
    </form>
  );
}