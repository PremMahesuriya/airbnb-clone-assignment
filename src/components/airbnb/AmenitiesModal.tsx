import {
  Archive,
  Armchair,
  Baby,
  Bath,
  BedDouble,
  Blinds,
  CalendarCheck,
  Car,
  Cctv,
  CircleSlash,
  Coffee,
  CookingPot,
  CupSoda,
  DoorClosed,
  DoorOpen,
  Dumbbell,
  Fan,
  GlassWater,
  Grid2x2,
  LampDesk,
  Microwave,
  PanelTop,
  PawPrint,
  PillBottle,
  Refrigerator,
  Shirt,
  ShowerHead,
  Snowflake,
  SprayCan,
  Tv,
  Umbrella,
  Utensils,
  UtensilsCrossed,
  WashingMachine,
  Waves,
  Wifi,
  Wind,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { listing } from "@/data/listing";

const itemIcons: Record<string, LucideIcon> = {
  Hairdryer: Wind,
  "Cleaning products": SprayCan,
  Shampoo: PillBottle,
  "Hot water": ShowerHead,
  "Shower gel": PillBottle,
  "Washing machine": WashingMachine,
  Hangers: Shirt,
  "Bed linen": BedDouble,
  "Room-darkening blinds": Blinds,
  Iron: PanelTop,
  "Clothes storage": Archive,
  Cot: Baby,
  TV: Tv,
  "Air conditioning": Snowflake,
  "Ceiling fan": Fan,
  "Exterior security cameras on property": Cctv,
  "Carbon monoxide alarm": CircleSlash,
  "Smoke alarm": CircleSlash,
  Wifi: Wifi,
  "Dedicated workspace": LampDesk,
  Kitchen: UtensilsCrossed,
  Fridge: Refrigerator,
  Freezer: Refrigerator,
  Microwave: Microwave,
  "Cooking basics": UtensilsCrossed,
  "Crockery and cutlery": Utensils,
  Kettle: CookingPot,
  Coffee: Coffee,
  "Wine glasses": Wine,
  Toaster: CupSoda,
  Blender: GlassWater,
  Cooker: Grid2x2,
  "Private entrance": DoorOpen,
  "Patio or balcony": Umbrella,
  "Outdoor dining area": Armchair,
  "Free parking on premises": Car,
  Pool: Waves,
  "Hot tub": Bath,
  Gym: Dumbbell,
  "Pets allowed": PawPrint,
  "Cleaning available during stay": SprayCan,
  "Long-term stays allowed": CalendarCheck,
  "Self check-in": DoorClosed,
};

type AmenitiesModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function AmenitiesModal({ open, onOpenChange }: AmenitiesModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto p-0 [&>button]:left-4 [&>button]:right-auto">
        <div className="px-6 pt-8">
          <DialogTitle className="text-2xl font-medium">What this place offers</DialogTitle>
        </div>
        <div className="px-6 pb-6">
          {listing.amenitiesModal.map((group) => (
            <div key={group.category}>
              <h3 className="mt-8 mb-2 text-lg font-medium">{group.category}</h3>
              <ul>
                {group.items.map((item) => {
                  const unavailable = "unavailable" in group && group.unavailable?.includes(item);
                  const Icon = itemIcons[item] ?? UtensilsCrossed;
                  return (
                    <li
                      key={item}
                      className={`flex items-center gap-4 border-b border-border py-3.5 text-base ${
                        unavailable ? "text-muted-foreground/60 line-through" : ""
                      }`}
                    >
                      <Icon className="size-6 shrink-0" strokeWidth={1.4} aria-hidden="true" />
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
