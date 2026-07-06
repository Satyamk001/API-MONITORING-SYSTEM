import Drawer from '@/components/shared/Drawer';
import Button from '@/components/shared/Button';

interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  isLoading?: boolean;
}

export default function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = 'Confirm',
  isLoading = false
}: ConfirmDialogProps) {
  return (
    <Drawer open={open} onClose={onClose} title="CONFIRMATION REQUIRED">
      <div className="p-8">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.9] text-[#c73d25]">
            {title}<span className="text-text-primary">.</span>
          </h2>
          <p className="mt-4 font-mono text-sm tracking-widest text-text-primary leading-relaxed">
            {message}
          </p>
          <div className="mt-4 border-l-2 border-[#c73d25] pl-4 py-2 bg-[#c73d25]/5">
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#c73d25]">
              Warning: This action cannot be undone.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="px-6 py-3 font-mono text-[10px] uppercase tracking-widest bg-[#c73d25] text-white hover:bg-[#a6301d] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold border border-[#c73d25]"
          >
            {isLoading ? 'Processing...' : confirmLabel}
          </button>
        </div>
      </div>
    </Drawer>
  );
}
