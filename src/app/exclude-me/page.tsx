'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShieldX, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ExcludeMePage() {
  const [isExcluded, setIsExcluded] = useState(false);

  useEffect(() => {
    setIsExcluded(document.cookie.includes('prism_exclude_tracking=true'));
  }, []);

  const handleExclusion = () => {
    // Set a cookie that expires in 10 years
    document.cookie = "prism_exclude_tracking=true; path=/; max-age=315360000; SameSite=Lax";
    setIsExcluded(true);
  };

  const clearExclusion = () => {
    document.cookie = "prism_exclude_tracking=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    setIsExcluded(false);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <section className="pt-32 pb-16 px-6 flex flex-col items-center justify-center text-center">
        <div className="max-w-xl bg-neutral-50 border border-neutral-200 p-8 sm:p-12 rounded-lg shadow-sm space-y-8">
          <div className="w-16 h-16 bg-neutral-100 border border-neutral-200 rounded-lg flex items-center justify-center mx-auto">
            {isExcluded ? <ShieldX className="text-neutral-950" size={32} /> : <AlertTriangle className="text-amber-600" size={32} />}
          </div>
          
          <div className="space-y-4">
            <h1 className="text-3xl font-bold tracking-tight text-neutral-950">Internal Team Access</h1>
            <p className="text-neutral-600 leading-relaxed">
              If you are a team member, click the button below to stop your device from being tracked in the analytics database.
            </p>
          </div>

          {isExcluded ? (
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-2 text-emerald-700 font-semibold">
                <CheckCircle2 size={20} /> Tracking is DISABLED for this device
              </div>
              <Button variant="outline" onClick={clearExclusion} className="rounded-lg border-neutral-200 text-neutral-950 hover:bg-neutral-100 text-xs">
                Enable Tracking Again
              </Button>
            </div>
          ) : (
            <Button onClick={handleExclusion} className="bg-neutral-950 hover:bg-neutral-800 text-white rounded-lg px-10 h-14 font-bold w-full text-lg">
              Block My Tracking
            </Button>
          )}
          
          <p className="text-xs text-neutral-500">
            This settings uses a browser cookie. If you clear your browser data, you will need to revisit this page.
          </p>
        </div>
      </section>
    </div>
  );
}
