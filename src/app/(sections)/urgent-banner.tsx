import { AlertTriangle } from 'lucide-react';

export default function UrgentBanner() {
  return (
    <div className="bg-red-50 dark:bg-red-950/20 py-4 border-y border-red-100 dark:border-red-900/30">
      <div className="max-w-7xl mx-auto px-6 flex items-center gap-4 text-red-700 dark:text-red-400">
        <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" />
        <p className="font-semibold text-sm md:text-base">
          <span className="font-bold">IMPORTANTE:</span> Por el momento NO
          estamos recibiendo más gatitos. Nuestro refugio está al máximo de su
          capacidad operativa y financiera.
        </p>
      </div>
    </div>
  );
}
