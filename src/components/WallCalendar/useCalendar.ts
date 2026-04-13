import { useState, useMemo } from "react";
import {
  addMonths,
  subMonths,
  startOfMonth,
  isBefore,
  isSameDay,
} from "date-fns";

export interface Holiday {
  date: string;
  name: string;
  localName: string;
  type: "national" | "festival";
}

export function useCalendar() {
  const [currentMonth, setCurrentMonth] = useState(() => startOfMonth(new Date()));
  const [startDate, setStartDate] = useState<Date | null>(null);
  const [endDate, setEndDate] = useState<Date | null>(null);

  const holidays = useMemo<Holiday[]>(() => {
    const year = currentMonth.getFullYear();
    const fixedHolidays: Holiday[] = [
      { date: `${year}-01-01`, name: "New Year's Day", localName: "New Year", type: "festival" },
      { date: `${year}-01-26`, name: "Republic Day", localName: "Republic Day", type: "national" },
      { date: `${year}-05-01`, name: "Labour Day", localName: "Labour Day", type: "festival" },
      { date: `${year}-08-15`, name: "Independence Day", localName: "Independence Day", type: "national" },
      { date: `${year}-10-02`, name: "Gandhi Jayanti", localName: "Gandhi Jayanti", type: "national" },
      { date: `${year}-12-25`, name: "Christmas Day", localName: "Christmas Day", type: "festival" }
    ];

    // Additional major Indian festivals for 2026 since they fall on varying dates
    const festivals2026: Holiday[] = [
      { date: "2026-01-14", name: "Makar Sankranti", localName: "Makar Sankranti", type: "festival" },
      { date: "2026-02-15", name: "Maha Shivaratri", localName: "Maha Shivaratri", type: "festival" },
      { date: "2026-03-03", name: "Holi", localName: "Holi", type: "festival" },
      { date: "2026-03-19", name: "Ugadi / Gudi Padwa", localName: "Ugadi/Gudi Padwa", type: "festival" },
      { date: "2026-03-20", name: "Eid al-Fitr", localName: "Eid al-Fitr", type: "festival" },
      { date: "2026-03-28", name: "Ram Navami", localName: "Ram Navami", type: "festival" },
      { date: "2026-04-03", name: "Good Friday", localName: "Good Friday", type: "festival" },
      { date: "2026-05-27", name: "Eid al-Adha", localName: "Eid al-Adha", type: "festival" },
      { date: "2026-08-28", name: "Raksha Bandhan", localName: "Raksha Bandhan", type: "festival" },
      { date: "2026-09-04", name: "Janmashtami", localName: "Janmashtami", type: "festival" },
      { date: "2026-09-14", name: "Ganesh Chaturthi", localName: "Ganesh Chaturthi", type: "festival" },
      { date: "2026-10-19", name: "Dussehra", localName: "Dussehra", type: "festival" },
      { date: "2026-11-08", name: "Diwali", localName: "Diwali", type: "festival" }
    ];

    return year === 2026 ? [...fixedHolidays, ...festivals2026] : fixedHolidays;
  }, [currentMonth]);

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const onDateClick = (day: Date) => {
    if (!startDate || (startDate && endDate)) {
      setStartDate(day);
      setEndDate(null);
    } else {
      if (isBefore(day, startDate)) {
        setStartDate(day);
        setEndDate(null);
      } else {
        setEndDate(day);
      }
    }
  };

  const resetSelection = () => {
    setStartDate(null);
    setEndDate(null);
  };

  return {
    currentMonth,
    startDate,
    endDate,
    nextMonth,
    prevMonth,
    onDateClick,
    resetSelection,
    holidays,
  };
}
