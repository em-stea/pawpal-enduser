import {LucideIcon} from "lucide-react";

import {Text} from "@/shared/components/text/text";

interface InfoTileProps {
  icon: LucideIcon;
  label: string;
  value: string;
  iconClassName?: string;
}

export const InfoTile = ({icon: Icon, label, value, iconClassName}: InfoTileProps) => (
  <div className="flex min-w-0 flex-col items-center gap-3 rounded-lg bg-tertiary-900 p-4">
    <div
      className={`flex size-12 items-center justify-center rounded-md ${iconClassName ?? "bg-tertiary-800 text-tertiary-300"}`}
    >
      <Icon className="size-5" />
    </div>
    <div className="flex w-full min-w-0 flex-col items-center gap-1">
      <Text className="text-tertiary-500 uppercase" variant="caption.2">
        {label}
      </Text>
      <Text className="w-full truncate text-center">{value}</Text>
    </div>
  </div>
);
