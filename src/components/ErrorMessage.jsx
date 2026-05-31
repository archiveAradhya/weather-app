import { AlertTriangle } from 'lucide-react';

const ErrorMessage = ({ message }) => (
  <div className="dashboard-card flex items-start gap-3 rounded-[1.5rem] p-4 text-rose-50 animate-fadeUp">
    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-rose-500/90 text-white shadow-lg">
      <AlertTriangle className="h-5 w-5" />
    </div>
    <div>
      <p className="font-semibold">Weather signal interrupted</p>
      <p className="mt-1 text-sm text-rose-100/74">{message}</p>
    </div>
  </div>
);

export default ErrorMessage;
