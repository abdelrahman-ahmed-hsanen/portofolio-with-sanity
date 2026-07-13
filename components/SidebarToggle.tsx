"use client";

import { SignInButton, useUser } from "@clerk/nextjs";
import { MessageCircle, Sparkles } from "lucide-react";
import { useSidebar } from "./ui/sidebar";

import { HERO_QUERY_RESULT } from "@/sanity.types";

function SidebarToggle({ profile }: { profile: HERO_QUERY_RESULT }) {
  const { toggleSidebar, open, isMobile, openMobile } = useSidebar();
  const { isSignedIn } = useUser();

  const isSidebarOpen = isMobile ? openMobile : open;

  if (isSidebarOpen) return null;

  const phone = profile?.phone;
  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi ${profile?.firstName}, I found your portfolio and I'd like to discuss a project.`,
    );

    window.open(
      `https://wa.me/${phone}?text=${message}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  const buttonStyles = `
  relative w-16 h-16 rounded-full
  bg-gradient-to-br from-[#25D366] via-[#22C55E] to-[#128C7E]
  text-white
  shadow-[0_10px_30px_rgba(37,211,102,0.45)]
  hover:shadow-[0_15px_40px_rgba(37,211,102,0.6)]
  transition-all duration-300
  hover:scale-110
  active:scale-95
  flex items-center justify-center
  cursor-pointer
`;

  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Animated glow */}
      <div className="absolute inset-0 rounded-full bg-green-500/30 blur-2xl animate-ping [animation-duration:2s]" />
      <div className="absolute inset-0 rounded-full bg-green-400/40 blur-xl animate-pulse [animation-duration:3s]" />

      {/* Sparkle badge */}
      <div className="absolute -top-1 -right-1 z-10">
        <div className="h-6 w-6 rounded-full bg-[#25D366] shadow-lg shadow-green-500/40 flex items-center justify-center animate-bounce [animation-duration:2s]">
          <Sparkles className="h-3 w-3 text-white" />
        </div>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 rounded-lg bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-white/40 dark:border-white/20 text-sm font-medium text-neutral-800 dark:text-neutral-200 whitespace-nowrap opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-hover:-translate-y-1 transition-all duration-300 pointer-events-none shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]">
        Chat with Me On WhatsApp
        {/* Tooltip arrow */}
        <div className="absolute -bottom-1 right-6 w-2 h-2 rotate-45 bg-white/90 dark:bg-black/90 border-r border-b border-white/40 dark:border-white/20" />
      </div>

      {isSignedIn ? (
        <button
          type="button"
          onClick={handleWhatsApp}
          className={buttonStyles}
          aria-label="Chat with Me On WhatsApp"
        >
          <MessageCircle className="h-7 w-7  text-white transition-transform group-hover:scale-110" />
        </button>
      ) : (
        <SignInButton mode="modal">
          <button
            type="button"
            className={buttonStyles}
            aria-label="Chat with Me On WhatsApp"
          >
            <MessageCircle className="h-7 w-7 text-white transition-transform group-hover:scale-110" />
          </button>
        </SignInButton>
      )}
    </div>
  );
}

export default SidebarToggle;
