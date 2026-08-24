import { useState } from "react";
import { Link2, Check } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { listing } from "@/data/listing";

type ShareModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ShareModal({ open, onOpenChange }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const url = typeof window !== "undefined" ? window.location.href : "";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogTitle className="text-xl font-medium">Share this listing</DialogTitle>
        <p className="text-sm text-muted-foreground">{listing.title}</p>
        <button
          type="button"
          onClick={copyLink}
          className="mt-2 flex items-center gap-3 rounded-xl border border-border p-4 text-left transition-colors hover:bg-secondary"
        >
          <span className="icon-button size-10 border border-border-strong">
            {copied ? <Check className="size-4" /> : <Link2 className="size-4" />}
          </span>
          <span>
            <span className="block font-medium">{copied ? "Copied!" : "Copy link"}</span>
            <span className="block truncate text-sm text-muted-foreground">{url}</span>
          </span>
        </button>
      </DialogContent>
    </Dialog>
  );
}
