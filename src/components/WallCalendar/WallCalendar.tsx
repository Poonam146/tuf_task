"use client";

import { useCalendar } from "./useCalendar";
import { ImageBanner } from "./ImageBanner";
import { Header } from "./Header";
import { CalendarGrid } from "./CalendarGrid";
import { NotesPanel } from "./NotesPanel";

export function WallCalendar() {
  const {
    currentMonth,
    startDate,
    endDate,
    nextMonth,
    prevMonth,
    onDateClick,
    holidays,
  } = useCalendar();

  return (
    <div className="w-full max-w-[650px] mx-auto my-4 sm:my-8 relative flex flex-col items-center">
      
      {/* Top hanger and nail */}
      <div className="absolute -top-12 z-0 flex flex-col items-center">
        {/* The Nail */}
        <div className="w-4 h-4 z-10 rounded-full bg-gradient-to-br from-zinc-100 via-zinc-400 to-zinc-800 shadow-[inset_0_1px_1px_rgba(255,255,255,0.9),_0_5px_6px_rgba(0,0,0,0.6)] border border-zinc-600 relative top-1.5" />
        
        {/* The Hanger Hook */}
        <div className="w-28 h-12 relative z-0 -mt-2">
          <svg viewBox="0 0 100 50" className="w-full h-full drop-shadow-[0_3px_4px_rgba(0,0,0,0.4)]" preserveAspectRatio="none">
            <defs>
              <linearGradient id="metal-hook" x1="0%" y1="0%" x2="0%" y2="100%">
             
                <stop offset="40%" stopColor="#010101ff" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>
            </defs>
            <path 
              d="M 10 50 L 40 18 Q 50 0 60 18 L 90 50" 
              fill="none" 
              stroke="url(#metal-hook)" 
              strokeWidth="2" 
              strokeLinecap="round" 
            />
          </svg>
        </div>
      </div>

      {/* Spiral bind loops */}
      <div className="absolute -top-3 w-full px-12 flex justify-between z-30 pointer-events-none">
        <div className="flex gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={`l-${i}`} className="relative flex flex-col items-center">
              <div className="w-[5px] h-8 bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 rounded-full shadow-lg border border-gray-600 z-10" />
              <div className="w-2.5 h-2.5 bg-[#1a1a1a] rounded-full absolute -bottom-1" />
            </div>
          ))}
        </div>
        <div className="flex gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={`r-${i}`} className="relative flex flex-col items-center">
              <div className="w-[5px] h-8 bg-gradient-to-r from-gray-400 via-gray-200 to-gray-500 rounded-full shadow-lg border border-gray-600 z-10" />
              <div className="w-2.5 h-2.5 bg-[#1a1a1a] rounded-full absolute -bottom-1" />
            </div>
          ))}
        </div>
      </div>

      {/* Main Poster Body */}
      <div className="w-full bg-white dark:bg-zinc-950 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] pb-6 relative z-20 border border-gray-200 dark:border-gray-800">
        
        <ImageBanner currentMonth={currentMonth} />
        
        {/* Navigation controls overlaid just below the banner */}
        <div className="flex justify-end px-12 -mt-4 mb-2 relative z-20">
           <Header onPrevMonth={prevMonth} onNextMonth={nextMonth} />
        </div>
        
        {/* Layout */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-4 px-6 sm:px-10 mt-0">
          <div className="md:col-span-2">
            <NotesPanel currentMonth={currentMonth} />
          </div>
          
          <div className="md:col-span-5">
            <CalendarGrid
              currentMonth={currentMonth}
              startDate={startDate}
              endDate={endDate}
              onDateClick={onDateClick}
              holidays={holidays}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
