import { isToday, format } from "date-fns";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Holiday } from "./useCalendar";

interface DayCellProps {
  day: Date;
  isCurrentMonth: boolean;
  isWeekend: boolean;
  isStartDate: boolean;
  isEndDate: boolean;
  isInRange: boolean;
  onClick: (day: Date) => void;
  holiday?: Holiday;
}

export function DayCell({ day, isCurrentMonth, isWeekend, isStartDate, isEndDate, isInRange, onClick, holiday }: DayCellProps) {
  const isSelected = isStartDate || isEndDate;

  return (
    <div className="relative flex justify-center group cursor-pointer" onClick={() => onClick(day)} title={holiday ? holiday.name : undefined}>
      <div className={cn(
        "relative flex items-center justify-center w-8 h-8 rounded-full text-[13px] sm:text-[15px] transition-all duration-200 z-10 font-bold", 
        !isCurrentMonth && "text-gray-200 dark:text-gray-700 font-medium", 
        isCurrentMonth && !isWeekend && !isSelected && "text-gray-900 dark:text-gray-100 group-hover:bg-gray-100 dark:group-hover:bg-gray-800", 
        isCurrentMonth && isWeekend && !isSelected && "text-[#1ea4e1] dark:text-[#1ea4e1] group-hover:bg-[#e6f6fd] dark:group-hover:bg-blue-950", 
        isSelected && "text-white group-hover:opacity-90", 
        isToday(day) && !isSelected && "ring-2 ring-blue-500 text-blue-600 dark:text-blue-400"
      )}>
        <span className="relative z-10">{format(day, "d")}</span>
        
        {/* Holiday Marker Background for Unselected Days */}
        {holiday && !isSelected && (
          <div className={cn("absolute inset-0 rounded-full -z-10 transition-opacity", 
             isCurrentMonth ? "opacity-20 dark:opacity-30 group-hover:opacity-40" : "opacity-5 dark:opacity-10"
          )} style={{
            background: holiday.type === "national"
              ? "linear-gradient(135deg, #FF9933 0%, #FF9933 33%, #FFFFFF 33%, #FFFFFF 66%, #138808 66%, #138808 100%)"
              : "linear-gradient(135deg, #f43f5e 0%, #d946ef 50%, #3b82f6 100%)"
          }} />
        )}
        
        {isSelected && <motion.div layoutId="selection" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="absolute inset-0 bg-[#1ea4e1] rounded-full -z-10 shadow-md" />}
      </div>
      
      {/* Small Underline Indicator */}
      {holiday && !isSelected && (
        <div className={cn("absolute -bottom-1 flex w-4 h-1 shadow-sm overflow-hidden rounded-sm transition-transform group-hover:scale-125",
             !isCurrentMonth && "opacity-30 grayscale-[50%]"
        )}>
          {holiday.type === "national" ? (
            <>
              <div className="flex-1 bg-[#FF9933]" />
              <div className="flex-1 bg-white" />
              <div className="flex-1 bg-[#138808]" />
            </>
          ) : (
            <div className="flex-1 bg-gradient-to-r from-rose-500 via-fuchsia-500 to-blue-500" />
          )}
        </div>
      )}

      {/* Range connector */}
      {isInRange && !isSelected && <div className="absolute inset-y-1 inset-x-0 bg-[#1ea4e1]/10 dark:bg-[#1ea4e1]/20 -z-10" />}
      {isStartDate && !isEndDate && isInRange && <div className="absolute inset-y-1 right-0 left-1/2 bg-[#1ea4e1]/10 dark:bg-[#1ea4e1]/20 -z-10" />}
      {isEndDate && !isStartDate && isInRange && <div className="absolute inset-y-1 left-0 right-1/2 bg-[#1ea4e1]/10 dark:bg-[#1ea4e1]/20 -z-10" />}
    </div>
  );
}
