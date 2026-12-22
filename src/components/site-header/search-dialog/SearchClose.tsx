import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';

export function SearchClose() {
  return (
    <Dialog.Close
      render={
        <Button variant="playback" size="playback" aria-label="Close search" />
      }
    >
      <span className="max-md:hidden">Esc</span>
      <span className="md:hidden">Cancel</span>
    </Dialog.Close>
  );
}
