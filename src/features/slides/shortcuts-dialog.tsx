"use client";

import { Dialog } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";

const shortcuts: { keys: string[]; action: string }[] = [
  { keys: ["→", "Space"], action: "Next slide" },
  { keys: ["←"], action: "Previous slide" },
  { keys: ["Home", "End"], action: "First or last slide" },
  { keys: ["G"], action: "Slide overview" },
  { keys: ["T"], action: "Study assistant" },
  { keys: ["F"], action: "Toggle fullscreen" },
  { keys: ["?"], action: "Show this list" },
  { keys: ["Esc"], action: "Close a panel or leave fullscreen" },
];

export function ShortcutsDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} title="Keyboard shortcuts" className="w-[min(30rem,calc(100%-2rem))]">
      <dl className="divide-y px-5">
        {shortcuts.map(({ keys, action }) => (
          <div key={action} className="flex items-center justify-between gap-4 py-3">
            <dt className="text-sm">{action}</dt>
            <dd className="flex gap-1.5">
              {keys.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <p className="px-5 pt-2 pb-5 text-xs text-muted-foreground">On touch screens, swipe left or right to change slides.</p>
    </Dialog>
  );
}
