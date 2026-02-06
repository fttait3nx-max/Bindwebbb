import { BruteForceStatus } from "@shared/schema";
import { useState, useEffect } from "react";
import { useBruteForceStatus, useStartBruteForce, useStopBruteForce, useGetBindInfo } from "@/hooks/use-garena";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Loader2, Play, Square, AlertTriangle, CheckCircle, Shield, Mail, User, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function BruteForce() {
  const [token, setToken] = useState("");
  const { toast } = useToast();
  const bruteForceStatus = useBruteForceStatus();
  const status = bruteForceStatus.data as BruteForceStatus | undefined;
  const { mutate: checkBind, data: bindData, isPending: isCheckingBind } = useGetBindInfo();
  const startMutation = useStartBruteForce();
  const stopMutation = useStopBruteForce();

  // Load bind info when token is entered or when automation starts
  useEffect(() => {
    if (token.trim().length > 10) {
      const timer = setTimeout(() => {
        checkBind({ access_token: token.trim() });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [token]);

  const handleStart = async () => {
    if (!token.trim()) return;
    try {
      await startMutation.mutateAsync({ access_token: token.trim() });
      toast({ title: "Success", description: "Brute-force process started." });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  const handleStop = async () => {
    try {
      await stopMutation.mutateAsync();
      toast({ title: "Stopped", description: "Brute-force process stopped." });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-display font-bold tracking-tight">Code Recovery Automation</h1>
          <p className="text-muted-foreground">Automated unbind recovery with live progress tracking.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Configuration Card */}
          <Card className="md:col-span-1 h-fit">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Setup
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Access Token</label>
                <Input
                  placeholder="Paste Garena access token..."
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  className="bg-secondary/30 font-mono text-xs h-24 py-2 px-3 align-top resize-none"
                  disabled={status?.isRunning}
                />
              </div>

              {isCheckingBind && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Loader2 className="w-3 h-3 animate-spin" />
                  Checking bind status...
                </div>
              )}
            </CardContent>
            <CardFooter>
              {!status?.isRunning && !status?.found ? (
                <Button onClick={handleStart} className="w-full" disabled={!token.trim() || startMutation.isPending}>
                  {startMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 mr-2" />}
                  Start Process
                </Button>
              ) : status?.isRunning ? (
                <Button variant="destructive" onClick={handleStop} className="w-full">
                  <Square className="w-4 h-4 mr-2" /> Stop
                </Button>
              ) : (
                <Button variant="outline" onClick={() => window.location.reload()} className="w-full">
                  New Search
                </Button>
              )}
            </CardFooter>
          </Card>

          {/* Progress & Results */}
          <div className="md:col-span-2 space-y-6">
            {/* Bind Info Snapshot */}
            {bindData?.data && (
              <Card className="bg-primary/5 border-primary/10">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-1">
                        <User className="w-3 h-3" /> Current Email
                      </span>
                      <p className="text-sm font-mono truncate">{bindData.data.current_email || "Not Set"}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-1">
                        <Mail className="w-3 h-3" /> Pending Email
                      </span>
                      <p className="text-sm font-mono truncate">{bindData.data.pending_email || "None"}</p>
                    </div>
                    <div className="col-span-2 space-y-1">
                      <span className="text-[10px] font-bold uppercase text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Cooldown
                      </span>
                      <p className="text-sm font-medium">{bindData.data.countdown_human}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Automation Status */}
            <Card className="flex-1">
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  Status
                  {status?.isRunning && (
                    <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {status?.isRunning ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-secondary/30 p-4 rounded-xl text-center">
                        <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Testing Code</p>
                        <p className="text-3xl font-display font-bold tracking-widest text-primary">
                          {status.currentCode}
                        </p>
                      </div>
                      <div className="bg-secondary/30 p-4 rounded-xl text-center">
                        <p className="text-xs font-bold text-muted-foreground uppercase mb-1">Attempts</p>
                        <p className="text-3xl font-display font-bold">{status.attempts}</p>
                      </div>
                    </div>

                    {status.isRateLimited && (
                      <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 p-4 rounded-xl flex items-start gap-3">
                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                        <div className="text-sm">
                          <p className="font-bold text-amber-700 dark:text-amber-400">Security Limit Detected</p>
                          <p className="text-amber-600 dark:text-amber-500">Waiting for API cooling period. Automation will resume automatically.</p>
                        </div>
                      </div>
                    )}
                  </div>
                ) : status?.found ? (
                  <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 p-8 rounded-xl text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto text-green-600">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold text-green-700 dark:text-green-400">Success! Code Found</h3>
                      <p className="text-sm text-green-600 dark:text-green-500">The account secondary password is:</p>
                      <p className="text-5xl font-display font-bold text-green-800 dark:text-green-300 py-4 tracking-tighter">
                        {status.foundCode}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="h-48 flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                    <Shield className="w-8 h-8 mb-2 opacity-20" />
                    <p className="text-sm font-medium">No active automation</p>
                  </div>
                )}

                {status?.lastError && !status.found && (
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase text-muted-foreground">API Response</p>
                    <div className="text-[10px] font-mono text-muted-foreground bg-secondary/20 p-3 rounded-xl border border-border/50 break-all">
                      <span className="text-primary mr-2">&gt;</span>
                      {status.lastError}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
