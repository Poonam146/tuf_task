import { format } from "date-fns";

const MONTH_IMAGES = [
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2000&auto=format&fit=crop", // January (Snow Mountain)
  "https://images.unsplash.com/photo-1445543949571-ffc3e0e2f55e?q=80&w=2000&auto=format&fit=crop", // February (Winter Lake)
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=2000&auto=format&fit=crop", // March (Spring Green)
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop", // April (Spring Forest)
  "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=2000&auto=format&fit=crop", // May (Spring Flowers)
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2000&auto=format&fit=crop", // June (Summer Beach)
  "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=2000&auto=format&fit=crop", // July (Ocean Cliff)
  "https://thumbs.dreamstime.com/b/indian-tricolor-flag-background-independence-day-watercolor-colors-website-banner-greeting-card-design-template-381346795.jpg", // August (Golden Landscape)
  "https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=2000&auto=format&fit=crop", // September (Early Autumn)
  "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?q=80&w=2000&auto=format&fit=crop", // October (Autumn Leaves)
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2000&auto=format&fit=crop", // November (Foggy Forest)
  "https://images.unsplash.com/photo-1516086650426-17b2b07e86cf?q=80&w=2000&auto=format&fit=crop", // December (Snowy Village)
];

interface ImageBannerProps {
  currentMonth: Date;
}

export function ImageBanner({ currentMonth }: ImageBannerProps) {
  const currentImage = MONTH_IMAGES[currentMonth.getMonth()];

  return (
    <div className="relative w-full h-[200px] sm:h-[260px]">
      {/* Background Image Container */}
      <div 
        key={currentImage} // Key added to force re-render and animation when switching months (Optional but nice)
        className="absolute top-0 w-full h-[85%] bg-cover bg-center animate-in fade-in duration-1000"
        style={{ backgroundImage: `url('${currentImage}')` }}
      />
      
      {/* Geometric Overlay */}
      <div className="absolute bottom-0 w-full h-full pointer-events-none">
        <svg viewBox="0 0 1000 450" preserveAspectRatio="none" className="w-full h-full">
          {/* Blue geometric shape overlapping image */}
          <path d="M0,280 L350,380 L1000,100 L1000,450 L0,450 Z" fill="#1ea4e1" />
          
          {/* White cutout shape overlapping blue from the bottom */}
          <path d="M0,450 L400,280 L1000,450 Z" className="fill-white dark:fill-zinc-950" />
        </svg>

        {/* Text inside the blue right area */}
        <div className="absolute right-6 sm:right-10 md:right-14 bottom-[10%] text-right text-zinc-900 dark:text-white drop-shadow-md">
          <div className="text-xl md:text-2xl font-light tracking-[0.2em] leading-none mb-1">
            {format(currentMonth, "yyyy")}
          </div>
          <div className="text-3xl md:text-4xl lg:text-[2.5rem] font-extrabold uppercase tracking-widest leading-none">
            {format(currentMonth, "MMMM")}
          </div>
        </div>
      </div>
    </div>
  );
}
