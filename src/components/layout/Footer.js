'use client';

import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="relative py-8 bg-[#050507] border-t border-[#111116] mt-auto overflow-hidden">
            <div className="max-w-[1000px] mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">

                    {/* Brand / Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-[8px] flex items-center justify-center bg-[#111116] border border-[#222] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_2px_5px_rgba(0,0,0,0.4)]">
                            {/* Simple minimal geometric logo or Athena text */}
                            <div className="w-3 h-3 bg-[#EAEAEA] rounded-[2px]" />
                        </div>
                        <span className="text-[14px] font-bold text-[#EAEAEA] tracking-widest uppercase">
                            Athena
                        </span>
                    </div>

                    {/* Navigation Links - Skeuomorphic Pills */}
                    <div className="flex items-center flex-wrap justify-center gap-3 flex-row">
                        <Link href="/swap"
                            className="px-4 py-2 rounded-[8px] bg-[#0A0A0E] border border-[#1A1A22] text-[12px] font-bold text-[#888] uppercase tracking-widest hover:text-[#EAEAEA] hover:bg-[#111116] hover:border-[#333] transition-all duration-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02),0_2px_5px_rgba(0,0,0,0.3)] active:translate-y-[1px]"
                        >
                            Swap
                        </Link>

                        <a href="https://bscscan.com" target="_blank" rel="noopener noreferrer"
                            className="px-4 py-2 rounded-[8px] bg-[#0A0A0E] border border-[#1A1A22] text-[12px] font-bold text-[#888] uppercase tracking-widest hover:text-[#EAEAEA] hover:bg-[#111116] hover:border-[#333] transition-all duration-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02),0_2px_5px_rgba(0,0,0,0.3)] active:translate-y-[1px]"
                        >
                            BscScan
                        </a>

                        <a href="https://x.com/athena_protocol" target="_blank" rel="noopener noreferrer"
                            className="px-4 py-2 rounded-[8px] bg-[#0A0A0E] border border-[#1A1A22] text-[12px] font-bold text-[#888] uppercase tracking-widest hover:text-[#EAEAEA] hover:bg-[#111116] hover:border-[#333] transition-all duration-200 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02),0_2px_5px_rgba(0,0,0,0.3)] active:translate-y-[1px]"
                        >
                            Follow on X
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
