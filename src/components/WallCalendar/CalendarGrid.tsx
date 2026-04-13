import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isWeekend, isSameDay, isWithinInterval, format } from "date-fns";
import { DayCell } from "./DayCell";
import { motion, AnimatePresence } from "framer-motion";
import { Holiday } from "./useCalendar";

interface CalendarGridProps {
  currentMonth: Date;
  startDate: Date | null;
  endDate: Date | null;
  onDateClick: (day: Date) => void;
  holidays: Holiday[];
}

const DAYS_OF_WEEK = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

export function CalendarGrid({ currentMonth, startDate, endDate, onDateClick, holidays }: CalendarGridProps) {
  const monthStart = startOfMonth(currentMonth);
  const calendarDays = eachDayOfInterval({ start: startOfWeek(monthStart, { weekStartsOn: 1 }), end: endOfWeek(endOfMonth(monthStart), { weekStartsOn: 1 }) });

  return (
    <div className="w-full pt-0">
      <div className="grid grid-cols-7 mb-2 px-2 sm:px-0">
        {DAYS_OF_WEEK.map((day, idx) => (
          <div key={day} className={`text-center text-[10px] sm:text-[11px] font-extrabold tracking-widest ${idx >= 5 ? "text-[#1ea4e1]" : "text-gray-600 dark:text-gray-400"}`}>{day}</div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={currentMonth.toISOString()} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} transition={{ duration: 0.2 }} className="grid grid-cols-7 gap-y-2 sm:gap-y-3 px-0">
          {calendarDays.map((day) => {
            const formattedDay = format(day, "yyyy-MM-dd");
            const holiday = holidays.find(h => h.date === formattedDay);
            return (
              <DayCell key={day.toISOString()} day={day} isCurrentMonth={isSameMonth(day, monthStart)} isWeekend={day.getDay() === 0 || day.getDay() === 6} isStartDate={startDate ? isSameDay(day, startDate) : false} isEndDate={endDate ? isSameDay(day, endDate) : false} isInRange={startDate && endDate ? isWithinInterval(day, { start: startDate, end: endDate }) : false} onClick={onDateClick} holiday={holiday} />
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
