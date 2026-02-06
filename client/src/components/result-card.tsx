import { BindInfoResponse } from "@shared/schema";
import { AlertCircle, CheckCircle, Clock, Mail, Shield, User } from "lucide-react";
import { motion } from "framer-motion";
import { CollapsibleJson } from "./ui/collapsible-json";
import { cn } from "@/lib/utils";

interface ResultCardProps {
  data: BindInfoResponse;
}

export function ResultCard({ data }: ResultCardProps) {
  const isSuccess = data.status === "success" || !data.error;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto space-y-6"
    >
      {/* Main Status Card */}
      <div className="bg-card rounded-2xl shadow-xl shadow-black/5 border border-border overflow-hidden">
        {/* Header */}
        <div className={cn(
          "px-6 py-4 border-b border-border flex items-center gap-3",
          isSuccess ? "bg-green-50/50 dark:bg-green-900/10" : "bg-red-50/50 dark:bg-red-900/10"
        )}>
          {isSuccess ? (
            <div className="p-2 rounded-full bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400">
              <CheckCircle className="w-5 h-5" />
            </div>
          ) : (
            <div className="p-2 rounded-full bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">
              <AlertCircle className="w-5 h-5" />
            </div>
          )}
          <div>
            <h3 className="text-lg font-bold text-foreground">
              {isSuccess ? "Check Successful" : "Check Failed"}
            </h3>
            <p className="text-sm text-muted-foreground font-medium">
              {data.status || "Unknown Status"}
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {data.error && (
            <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-xl text-sm font-medium flex items-start gap-2">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p>{data.error}</p>
            </div>
          )}

          {data.summary && (
            <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/20 rounded-xl p-4">
              <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Shield className="w-3 h-3" />
                Summary
              </h4>
              <p className="text-amber-900 dark:text-amber-100 text-sm leading-relaxed">
                {data.summary}
              </p>
            </div>
          )}

          {data.data && (
            <div className="grid gap-4 md:grid-cols-2">
              {/* Current Email */}
              <div className="bg-secondary/50 p-4 rounded-xl border border-border/50">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <User className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Current Email</span>
                </div>
                <p className="font-mono text-sm truncate" title={data.data.current_email}>
                  {data.data.current_email || "N/A"}
                </p>
              </div>

              {/* Pending Email */}
              <div className="bg-secondary/50 p-4 rounded-xl border border-border/50">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Mail className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Pending Email</span>
                </div>
                <p className="font-mono text-sm truncate" title={data.data.pending_email}>
                  {data.data.pending_email || "None"}
                </p>
              </div>

              {/* Countdown - Full width */}
              <div className="bg-primary/5 p-4 rounded-xl border border-primary/10 md:col-span-2">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Change Cooldown</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-display font-bold text-foreground">
                    {data.data.countdown_human || "Ready to change"}
                  </span>
                  {data.data.countdown_seconds > 0 && (
                    <span className="text-xs text-muted-foreground font-mono">
                      ({data.data.countdown_seconds}s remaining)
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {data.response_text && !data.data && (
             <div className="bg-secondary/30 p-4 rounded-xl text-sm font-mono text-muted-foreground break-all">
               {data.response_text}
             </div>
          )}
        </div>
      </div>

      {/* Raw Response Section */}
      <CollapsibleJson data={data} title="View Raw API Response" />
    </motion.div>
  );
}
