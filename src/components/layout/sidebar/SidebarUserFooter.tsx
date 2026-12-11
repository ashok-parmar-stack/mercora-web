"use client";

import React from "react";
import { APP_CONFIG } from "@/config/app.config";

interface SidebarUserFooterProps {
  user?: any;
  isCollapsed: boolean;
  onLogout?: () => void;
}

export function SidebarUserFooter({ isCollapsed }: SidebarUserFooterProps) {
  if (isCollapsed) {
    return (
      <div className="flex flex-col items-center py-2" title={`${APP_CONFIG.appName} · Online`}>
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-[#2B1220] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/80 select-none">
      <div className="flex items-center gap-2 min-w-0">
        <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0 animate-pulse" />
        <span className="text-[11px] font-semibold text-white/90 truncate">
          {APP_CONFIG.appName}
        </span>
      </div>
      <span className="font-mono text-[10px] text-white/50 flex-shrink-0">
        {APP_CONFIG.isProduction ? "Live" : APP_CONFIG.environment}
      </span>
    </div>
  );
}

export default SidebarUserFooter;
