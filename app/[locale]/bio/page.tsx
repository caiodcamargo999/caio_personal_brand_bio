"use client";

import Image from "next/image";
import photo from "/caio-profile-2026.jpg";
import { useI18n } from "@/lib/i18n";
import { LinkedInLogo } from "@/components/icons/LinkedInLogo";
import { InstagramLogo } from "@/components/icons/InstagramLogo";
import { XLogo } from "@/components/icons/XLogo";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {
	HeroBlurReveal,
	RaritySpotlightCard,
} from "@/components/motion/rarity-motion-suite";

export default function BioPage() {
	const { t, locale } = useI18n();

	return (
		<main className="relative z-10 mx-auto max-w-[720px] w-full px-4 py-6 sm:py-8 md:py-10 lg:py-14">
			{/* Language Switcher - Top Right */}
			<div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
				<LanguageSwitcher />
			</div>

			<header className="mb-8 sm:mb-10 text-center pt-6">
				<HeroBlurReveal delay={0.04} className="space-y-4 sm:space-y-6">
					<div className="relative mx-auto h-[104px] w-[104px] sm:h-[124px] sm:w-[124px] md:h-[140px] md:w-[140px]">
						<div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#9E3FFD] via-[#7B46FF] to-[#1EE6B4] opacity-70 blur-sm" />
						<Image
							src={photo}
							alt="Caio de Camargo's Profile Photo"
							width={140}
							height={140}
							className="relative h-full w-full rounded-full border-2 border-[#0b0b10] object-cover object-[60%_40%] shadow-2xl"
							priority
							unoptimized
						/>
					</div>
					<div className="space-y-3 sm:space-y-4">
						<h1 className="bg-gradient-to-tr from-white via-purple-100 to-white bg-clip-text text-2xl font-bold tracking-[-0.035em] text-transparent sm:text-3xl md:text-5xl sm:leading-[1.08] text-balance">
							{t("hero.title")}
						</h1>
						<p className="mx-auto max-w-[520px] text-balance text-sm sm:text-base md:text-lg font-light leading-relaxed text-zinc-400 px-2 sm:px-4">
							{t("hero.subtitle")}
						</p>
					</div>
				</HeroBlurReveal>
			</header>

			{/* Main cards section */}
			<section className="mb-6 sm:mb-8 space-y-4 sm:space-y-5">
				<HeroBlurReveal delay={0.14}>
					<RaritySpotlightCard withGrid active className="group hover:-translate-y-1">
						<a href={`/${locale}#book-call`} className="block p-6 sm:p-7 md:p-8">
							<div className="space-y-4">
								<div className="flex items-center justify-between gap-4">
									<span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#1EE6B4] bg-[#1EE6B4]/10 border border-[#1EE6B4]/25 px-3 py-1 rounded-full">
										01 // AUDIT
									</span>
									<span className="w-9 h-9 rounded-full bg-[#9E3FFD] text-white grid place-items-center transition-transform duration-300 group-hover:-rotate-45 shadow-[0_0_20px_rgba(158,63,253,0.6)]">
										<ArrowRight className="w-4 h-4 stroke-[2.4]" />
									</span>
								</div>
								<h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
									{t("cards.strategyConsultation.title")}
								</h2>
								<p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
									{t("cards.strategyConsultation.description")}
								</p>
							</div>
						</a>
					</RaritySpotlightCard>
				</HeroBlurReveal>

				<HeroBlurReveal delay={0.22}>
					<RaritySpotlightCard withGrid className="group hover:-translate-y-1">
						<a
							href="https://rarityagency.io"
							className="block p-6 sm:p-7 md:p-8"
						>
							<div className="space-y-4">
								<div className="flex items-center justify-between gap-4">
									<span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-300 bg-white/[0.05] border border-white/[0.1] px-3 py-1 rounded-full">
										02 // AGENCY
									</span>
									<span className="w-9 h-9 rounded-full bg-white/[0.08] text-zinc-200 grid place-items-center transition-all duration-300 group-hover:bg-[#9E3FFD]/25 group-hover:text-[#1EE6B4]">
										<ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
									</span>
								</div>
								<h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
									{t("cards.rarityAgency.title")}
								</h2>
								<p className="text-sm sm:text-base text-zinc-400 leading-relaxed font-light">
									{t("cards.rarityAgency.description")}
								</p>
							</div>
						</a>
					</RaritySpotlightCard>
				</HeroBlurReveal>
			</section>

			{/* Value proposition */}
			<HeroBlurReveal delay={0.3}>
				<section className="mb-8 rounded-2xl border border-white/[0.08] bg-[#11101a]/80 p-6 sm:p-7 text-center backdrop-blur-xl">
					<p className="mx-auto max-w-[500px] text-balance text-sm sm:text-base font-light text-zinc-300 leading-relaxed">
						{t("valueProposition.description")}
					</p>
				</section>
			</HeroBlurReveal>

			{/* Footer with social media icons */}
			<footer className="pb-4 sm:pb-5 text-center">
				<div className="mb-3 flex items-center justify-center gap-5 text-zinc-400">
					<a
						href="https://www.linkedin.com/in/caiodecamargo/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn Profile"
						className="hover:text-[#1EE6B4] transition-colors"
					>
						<LinkedInLogo size={20} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />
					</a>
					<a
						href="https://www.instagram.com/caiodcamargo/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Instagram Profile"
						className="hover:text-[#1EE6B4] transition-colors"
					>
						<InstagramLogo size={20} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />
					</a>
					<a
						href="https://x.com/caiodcamargo"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="X/Twitter Profile"
						className="hover:text-[#1EE6B4] transition-colors"
					>
						<XLogo size={20} className="sm:w-5 sm:h-5 md:w-6 md:h-6" />
					</a>
				</div>
				<p className="text-xs sm:text-sm text-zinc-500">{t("footer.copyright")}</p>
			</footer>
		</main>
	);
}
