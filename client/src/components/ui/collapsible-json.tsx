import { useState } from "react";
import { ChevronDown, ChevronRight, Code } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface CollapsibleJsonProps {
  data: any;
  title?: string;
  className?: string;
}

export function CollapsibleJson({ data, title = "Raw Data", className }: CollapsibleJsonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn("rounded-lg border border-border/50 bg-card overflow-hidden", className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-2 text-muted-foreground">
          <Code className="w-4 h-4" />
          <span>{title}</span>
        </div>
        {isOpen ? (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-4 py-3 bg-muted/30 border-t border-border/50 overflow-x-auto">
              <pre className="text-xs font-mono text-muted-foreground leading-relaxed">
                {JSON.stringify(data, null, 2)}
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
