import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

export function AnnouncementBar() {
  return (
    <div className="w-full bg-[#05111d] border-b border-border text-sm font-medium py-2.5 px-4 flex items-center justify-center text-muted-foreground z-50 relative">
      <p className="flex items-center gap-2">
        <span className="text-primary-foreground bg-primary px-2 py-0.5 rounded-sm text-xs font-bold mr-2 uppercase tracking-wider">New</span>
        Alpha Zone Release 14.0 expands Linux support and zero-day vulnerability management.
        <Link href="/" className="text-accent hover:text-white transition-colors flex items-center ml-1">
          Learn More <ArrowRight className="w-3 h-3 ml-1" />
        </Link>
      </p>
    </div>
  );
}
