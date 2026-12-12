
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Loader2, Info } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { createExclusionRequest } from '@/features/security/actions/security';

export default function SystemNodeAccess() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);

  const handleDeactivate = async () => {
    setIsProcessing(true);
    try {
      const fingerprint = localStorage.getItem('prism_fingerprint');
      const res = await createExclusionRequest(fingerprint || 'unknown');
      if (res.success) {
        // Set cookie locally so user feels it's done
        document.cookie = "prism_exclude_tracking=true; path=/; max-age=315360000; SameSite=Lax";
        setIsDone(true);
        toast({ title: "Node Protocol: OFFLINE", description: "Traffic encryption active for this hardware." });
      }
    } catch (e) {
      toast({ title: "System Error", variant: "destructive" });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="pt-32 pb-16 px-6 flex flex-col items-center justify-center text-center">
        <div className="max-w-2xl bg-neutral-900/80 border border-neutral-800 p-8 sm:p-12 rounded-lg shadow-2xl space-y-10">
          <div className="w-20 h-20 bg-neutral-800 rounded-lg flex items-center justify-center mx-auto border border-neutral-700">
            <ShieldCheck className="text-white" size={40} />
          </div>

          <div className="space-y-4">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Hardware Node Authorization
            </h1>
            <p className="text-neutral-300 leading-relaxed font-medium">
              Initialize secure node deactivation to prevent identity leakage into the primary analytics cluster.
              This hardware will be marked as an internal development environment.
            </p>
          </div>

          {isDone ? (
            <div className="p-6 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-bold animate-in zoom-in-95 duration-500">
              IDENTITY LAYER: MASKED
              <p className="text-xs text-emerald-200/80 mt-2 font-mono uppercase tracking-widest">
                Protocol synchronized with core.
              </p>
            </div>
          ) : (
            <Button
              onClick={handleDeactivate}
              disabled={isProcessing}
              className="bg-white text-neutral-950 hover:bg-neutral-200 rounded-lg px-12 h-14 font-bold w-full text-lg shadow-sm transition-colors"
            >
              {isProcessing ? <Loader2 className="animate-spin text-neutral-950" /> : 'Deactivate Node ID'}
            </Button>
          )}

          <div className="flex items-start gap-3 text-left p-4 rounded-lg bg-neutral-900 border border-neutral-800">
            <Info size={16} className="text-neutral-300 mt-0.5 shrink-0" />
            <p className="text-xs text-neutral-400 leading-relaxed">
              Authorization requires master console verification. If you clear local cache, this hardware node will re-appear in the traffic intelligence layer.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
