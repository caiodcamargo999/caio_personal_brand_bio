"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "pt", name: "Português", flag: "🇧🇷" },
  { code: "es", name: "Español", flag: "🇪🇸" },
];

export function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { locale, setLocale } = useI18n();

  const handleLanguageChange = (newLocale: string) => {
    // Remove current locale from pathname and add new one
    const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, '');
    const newPath = `/${newLocale}${pathWithoutLocale}`;
    router.push(newPath);
    setLocale(newLocale as any);
    setIsOpen(false);
  };

  const currentLanguage = languages.find(lang => lang.code === locale) || languages[0];

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-7 sm:h-8 w-auto px-2.5 bg-white/[0.05] border-white/[0.1] hover:border-[#9E3FFD]/50 hover:bg-white/[0.09] text-zinc-200 hover:text-white transition-all duration-300 rounded-full"
        >
          <Globe className="h-3.5 w-3.5 mr-1.5 text-zinc-400 shrink-0" />
          <span className="hidden sm:inline text-xs font-medium tracking-wide">
            {currentLanguage.flag} {currentLanguage.name}
          </span>
          <span className="sm:hidden text-xs font-medium">
            {currentLanguage.flag}
          </span>
          <ChevronDown
            className={`h-3 w-3 ml-1 text-zinc-400 transition-transform duration-300 shrink-0 ${
              isOpen ? "rotate-180 text-[#1EE6B4]" : ""
            }`}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-44 bg-[#11101a]/95 backdrop-blur-xl border border-white/[0.12] rounded-xl p-1 shadow-2xl shadow-black/90"
      >
        {languages.map((language) => (
          <DropdownMenuItem
            key={language.code}
            onClick={() => handleLanguageChange(language.code)}
            className={`flex items-center px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 ${
              locale === language.code
                ? "bg-[#9E3FFD]/20 text-white font-semibold"
                : "text-zinc-400 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            <span className="text-base mr-2.5">{language.flag}</span>
            <span className="text-xs sm:text-sm font-medium">{language.name}</span>
            {locale === language.code && (
              <span className="ml-auto text-[#1EE6B4] text-xs font-bold">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
