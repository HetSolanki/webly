import { useState } from "react";
import { Github, Plus, Send, Sparkles, Code, Layout, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "./ui/input";
import NewProject from "./NewProject";

export default function AIStaticSiteGenerator() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content:
        "👋 Hi! I'm your AI assistant for generating static sites. Tell me what kind of website you'd like to create, and I'll help you build it!",
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = () => {
    if (!userInput.trim()) return;

    const newMessage = {
      id: Date.now(),
      role: "user",
      content: userInput,
    };

    setMessages((prev) => [...prev, newMessage]);
    setUserInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        role: "assistant",
        content: generateAIResponse(userInput),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const generateAIResponse = (input) => {
    // Simple simulated AI response logic
    return `Great! Based on your input: "${input}", I've generated a static site structure for you. You can customize it further by creating a new repository!`;
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Github className="w-7 h-7" />
          <h1 className="text-xl font-semibold">AI Site Generator</h1>
        </div>

        <NewProject />
      </header>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col max-w-4xl w-full mx-auto overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
          {messages.length === 1 && (
            <div className="text-center py-12 space-y-6">
              <div className="flex justify-center gap-4">
                <div className="bg-blue-100 p-4 rounded-xl">
                  <Layout className="w-6 h-6 text-blue-600" />
                </div>
                <div className="bg-purple-100 p-4 rounded-xl">
                  <Sparkles className="w-6 h-6 text-purple-600" />
                </div>
                <div className="bg-green-100 p-4 rounded-xl">
                  <Zap className="w-6 h-6 text-green-600" />
                </div>
              </div>
              <h2 className="text-2xl font-semibold text-gray-800">
                Create stunning static sites with AI
              </h2>
              <p className="text-gray-600 max-w-md mx-auto">
                Tell me what you want to build, and I'll generate a beautiful,
                responsive static website for you.
              </p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <Avatar className="w-8 h-8 bg-blue-600">
                  <AvatarFallback className="bg-blue-600 text-white text-sm">
                    AI
                  </AvatarFallback>
                </Avatar>
              )}

              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-white border border-gray-200 text-gray-800"
                }`}
              >
                <p className="whitespace-pre-line text-sm leading-relaxed">
                  {message.content}
                </p>
              </div>

              {message.role === "user" && (
                <Avatar className="w-8 h-8 bg-gray-700">
                  <AvatarFallback className="bg-gray-700 text-white text-sm">
                    You
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3 justify-start">
              <Avatar className="w-8 h-8 bg-blue-600">
                <AvatarFallback className="bg-blue-600 text-white text-sm">
                  AI
                </AvatarFallback>
              </Avatar>
              <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="border-t border-gray-200 bg-white px-4 py-4">
          <div className="max-w-3xl mx-auto flex gap-2">
            <Input
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Describe the website you want to create..."
              className="flex-1 rounded-full px-4"
            />
            <Button
              onClick={handleSendMessage}
              size="icon"
              className="rounded-full w-10 h-10"
              disabled={!userInput.trim()}
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
