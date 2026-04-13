import { format } from "date-fns";
import { useEffect, useState } from "react";

interface NotesPanelProps {
  currentMonth: Date;
}

export function NotesPanel({ currentMonth }: NotesPanelProps) {
  const [notes, setNotes] = useState("");
  const monthKey = format(currentMonth, "yyyy-MM");

  useEffect(() => {
    const savedNotes = localStorage.getItem(`calendar-notes-${monthKey}`);
    setNotes(savedNotes || "");
  }, [monthKey]);

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setNotes(val);
    localStorage.setItem(`calendar-notes-${monthKey}`, val);
  };

  return (
    <div className="w-full flex flex-col pt-0 h-full">
      <h3 className="text-[12px] font-extrabold text-[#1f2937] dark:text-gray-200 tracking-wide mb-2">
        Notes
      </h3>
      
      {/* Notebook lined style */}
      <div className="relative flex-1 min-h-[180px]">
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "repeating-linear-gradient(transparent, transparent 29px, var(--line-color) 29px, var(--line-color) 30px)",
            backgroundPosition: "0 4px",
          }}
        />
        <style dangerouslySetInnerHTML={{__html:`
          :root { --line-color: #d1d5db; }
          .dark { --line-color: #374151; }
        `}} />
        
        <textarea
          value={notes}
          onChange={handleNotesChange}
          className="w-full h-full bg-transparent resize-none focus:outline-none text-gray-800 dark:text-gray-200 relative z-10 font-medium text-sm"
          style={{ lineHeight: "30px" }}
        />
      </div>
    </div>
  );
}
