import { useState } from "react";
import { useGetBindInfo, useSendCode, useChangeEmail, useCancelRequest, useGetPlatforms, useVerifyIdentity, useUnbindIdentity } from "@/hooks/use-garena";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ResultCard } from "@/components/result-card";
import { Loader2, Search, ShieldCheck, Mail, Send, AlertCircle, XCircle, Share2, Unlock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [token, setToken] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [vCode, setVCode] = useState("");
  const [securityCode, setSecurityCode] = useState("");
  const { toast } = useToast();

  const { mutate: checkBind, isPending: isChecking, data, error, isError } = useGetBindInfo();
  const sendCodeMutation = useSendCode();
  const changeEmailMutation = useChangeEmail();
  const cancelMutation = useCancelRequest();
  const platformsMutation = useGetPlatforms();
  const verifyIdentityMutation = useVerifyIdentity();
  const unbindIdentityMutation = useUnbindIdentity();

  const handleCheck = () => {
    if (!token.trim()) return;
    checkBind({ access_token: token.trim() });
  };

  const handleSendCode = async () => {
    try {
      await sendCodeMutation.mutateAsync({ 
        access_token: token, 
        email: !data?.data?.current_email ? newEmail : undefined,
        security_code: securityCode 
      });
      toast({ title: "Success", description: "Verification code sent!" });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  const handleChangeEmail = async () => {
    try {
      await changeEmailMutation.mutateAsync({ 
        access_token: token, 
        new_email: newEmail, 
        verification_code: vCode,
        security_code: securityCode 
      });
      toast({ title: "Success", description: "Email change requested!" });
      handleCheck();
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  const handleCancel = async () => {
    try {
      await cancelMutation.mutateAsync({ access_token: token });
      toast({ title: "Success", description: "Recovery email request cancelled!" });
      handleCheck();
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  const handleUnbindRecovery = async () => {
    try {
      if (!securityCode) {
        toast({ variant: "destructive", title: "Error", description: "Security code is required for unbind" });
        return;
      }
      
      // Step 1: Verify Identity to get identity_token
      const verifyRes = await verifyIdentityMutation.mutateAsync({
        access_token: token,
        secondary_password: securityCode
      });

      if (verifyRes.status !== "success" || !verifyRes.identity_token) {
        throw new Error(verifyRes.message || "Identity verification failed");
      }

      // Step 2: Unbind using identity_token
      const unbindRes = await unbindIdentityMutation.mutateAsync({
        access_token: token,
        identity_token: verifyRes.identity_token
      });

      if (unbindRes.status === "success") {
        toast({ title: "Success", description: "Recovery email unbound successfully!" });
        handleCheck();
      } else {
        throw new Error(unbindRes.message || "Unbind failed");
      }
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  const handleCheckLinks = async () => {
    try {
      const result = await platformsMutation.mutateAsync({ access_token: token });
      const bounded = result.data?.bounded_accounts || [];
      const map = result.data?.platforms_map || {};
      
      console.log("Bounded Accounts:", bounded);
      console.log("Platform Map:", map);

      if (bounded.length === 0) {
        toast({ title: "Check Links", description: "No secondary links found on this account." });
      } else {
        const links = bounded.map((b: any) => {
          // Garena API returns platforms as numbers, map[b.platform] should give the name
          const name = map[b.platform] || map[String(b.platform)];
          if (name) return name;
          
          // Fallback mapping if platforms_map is missing some
          const fallbacks: Record<string, string> = {
            "3": "Facebook",
            "8": "Gmail",
            "10": "iCloud",
            "5": "VK",
            "11": "Twitter",
            "7": "Huawei"
          };
          return fallbacks[String(b.platform)] || `Unknown (${b.platform})`;
        }).join(", ");
        
        toast({ 
          title: "Links Found", 
          description: `This account is linked to: ${links}`,
        });
      }
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e.message });
    }
  };

  return (
    <div className="min-h-full bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary/5 to-transparent -z-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10" />
      <div className="absolute top-48 -left-24 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -z-10" />

      <main className="container max-w-4xl mx-auto px-4 py-8">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8 space-y-4"
        >
          <div className="inline-flex items-center justify-center p-3 bg-white dark:bg-card rounded-2xl shadow-lg shadow-primary/10 mb-4 border border-border/50">
            <ShieldCheck className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground">
            Garena Bind <span className="text-primary">Security</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Securely verify account status and manage recovery email bindings with ease.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-card rounded-2xl shadow-xl shadow-black/5 border border-border/50 p-6 md:p-8 mb-12 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-blue-400 to-primary/50" />
          
          <div className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="token" className="text-sm font-semibold text-foreground uppercase tracking-wider">
                Access Token
              </label>
              <Textarea
                id="token"
                placeholder="Paste your Garena access token here..."
                className="min-h-[120px] font-mono text-sm bg-secondary/30 resize-none focus:ring-primary/20 transition-all border-border hover:border-primary/30"
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Your token is sent securely to the Garena API via our proxy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button
                onClick={handleCheck}
                disabled={isChecking || !token.trim()}
                className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all active:scale-[0.99]"
              >
                {isChecking ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Checking Status...
                  </>
                ) : (
                  <>
                    <Search className="w-5 h-5 mr-2" />
                    Check Bind Info
                  </>
                )}
              </Button>

              <Button
                variant="outline"
                onClick={handleCheckLinks}
                disabled={platformsMutation.isPending || !token.trim()}
                className="w-full h-12 text-base font-semibold"
              >
                {platformsMutation.isPending ? (
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                ) : (
                  <Share2 className="w-5 h-5 mr-2" />
                )}
                Check Links
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="min-h-[200px] space-y-8">
          {isError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-destructive/5 border border-destructive/20 rounded-xl p-6 text-center max-w-xl mx-auto"
            >
              <div className="w-12 h-12 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-4 text-destructive">
                <AlertCircle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-destructive mb-2">Request Failed</h3>
              <p className="text-muted-foreground">
                {error instanceof Error ? error.message : "An unknown error occurred while communicating with the API."}
              </p>
            </motion.div>
          )}

          <AnimatePresence>
            {data && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <ResultCard data={data} />

                <div className="bg-card rounded-2xl shadow-xl border border-border/50 p-6 space-y-6">
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <Mail className="text-primary" /> {data?.data?.current_email ? "Change Recovery Email" : "Set Recovery Email"}
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        {data?.data?.current_email ? "Security Code (Optional)" : "Set New Security Code"}
                      </label>
                      <Input 
                        placeholder={data?.data?.current_email ? "Security Code" : "Create Security Code"} 
                        value={securityCode} 
                        onChange={(e) => setSecurityCode(e.target.value)}
                        className="bg-secondary/30"
                      />
                    </div>
                    <div className="flex flex-col gap-4">
                      <Button 
                        variant="secondary" 
                        className="w-full" 
                        onClick={handleSendCode}
                        disabled={sendCodeMutation.isPending || (!data?.data?.current_email && !newEmail)}
                      >
                        {sendCodeMutation.isPending ? <Loader2 className="animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                        {data?.data?.current_email ? "Send Verification Code" : "Send Code to New Email"}
                      </Button>

                      {data?.data?.pending_email && (
                        <Button
                          variant="destructive"
                          className="w-full"
                          onClick={handleCancel}
                          disabled={cancelMutation.isPending}
                        >
                          {cancelMutation.isPending ? <Loader2 className="animate-spin" /> : <XCircle className="mr-2 h-4 w-4" />}
                          Cancel Recovery Request
                        </Button>
                      )}

                      {data?.data?.current_email && (
                        <Button
                          variant="destructive"
                          className="w-full"
                          onClick={handleUnbindRecovery}
                          disabled={verifyIdentityMutation.isPending || unbindIdentityMutation.isPending || !securityCode}
                        >
                          {verifyIdentityMutation.isPending || unbindIdentityMutation.isPending ? <Loader2 className="animate-spin" /> : <Unlock className="mr-2 h-4 w-4" />}
                          Unbind Recovery Email
                        </Button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">New Recovery Email</label>
                      <Input 
                        type="email" 
                        placeholder="new@email.com" 
                        value={newEmail} 
                        onChange={(e) => setNewEmail(e.target.value)}
                        className="bg-secondary/30"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Verification Code (from Email)</label>
                      <Input 
                        placeholder="6-digit code" 
                        value={vCode} 
                        onChange={(e) => setVCode(e.target.value)}
                        className="bg-secondary/30"
                      />
                    </div>
                    <Button 
                      onClick={handleChangeEmail} 
                      className="w-full h-12 shadow-lg shadow-primary/25"
                      disabled={changeEmailMutation.isPending || !newEmail || !vCode || (!data?.data?.current_email && !securityCode)}
                    >
                      {changeEmailMutation.isPending ? <Loader2 className="animate-spin" /> : (data?.data?.current_email ? "Confirm Email Change" : "Confirm & Set Security Code")}
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {!data && !isError && !isChecking && (
            <div className="text-center py-12 opacity-50">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground font-medium">Results will appear here</p>
            </div>
          )}
        </div>
      </main>

      <footer className="border-t border-border/50 py-8 text-center text-sm text-muted-foreground">
        <p>Garena Bind Manager &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
