import {LucideIcon} from "lucide-react";

import {Text} from "@/shared/components/text/text";

export const INFO_TILE_COLOR = {
  secondary: "bg-secondary-500/15 text-secondary-500",
  neutral: "bg-tertiary-700 text-tertiary-300",
  primary: "bg-primary-500/15 text-primary-300",
} as const;

export type InfoTileColor = keyof typeof INFO_TILE_COLOR;

interface InfoTileProps {
  icon: LucideIcon;
  label: string;
  value: string;
  color?: InfoTileColor;
}

export const InfoTile = ({icon: Icon, label, value, color = "neutral"}: InfoTileProps) => (
  <div className="flex min-w-0 flex-col items-center gap-3 rounded-md bg-tertiary-900 p-4">
    <div
      className={`flex size-12 items-center justify-center rounded-md ${INFO_TILE_COLOR[color]}`}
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
