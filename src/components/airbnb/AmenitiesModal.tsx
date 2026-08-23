import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { listing } from "@/data/listing";

type AmenitiesModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AmenitiesModal({ open, onOpenChange }: AmenitiesModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto p-0">
        <div className="sticky top-0 z-10 border-b border-border bg-background px-6 py-4">
          <DialogTitle className="text-xl font-semibold">What this place offers</DialogTitle>
        </div>
        <div className="px-6 pb-6">
          {listing.amenitiesModal.map((group) => (
            <div key={group.category} className="border-b border-border py-6 last:border-b-0">
              <h3 className="text-lg font-semibold">{group.category}</h3>
              <ul className="mt-4 space-y-4">
                {group.items.map((item) => {
                  const unavailable = "unavailable" in group && group.unavailable?.includes(item);
                  return (
                    <li
                      key={item}
                      className={`text-[0.9375rem] ${unavailable ? "text-muted-foreground/60 line-through" : ""}`}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
