import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {cn} from "@/shared/lib/tw-merge/utils";

import {HealthRecord, HealthRecordTone} from "../../data/health-records.data";

const TONE_STYLES: Record<HealthRecordTone, {dot: string; status: string}> = {
  success: {
    dot: "bg-secondary-500",
    status: "text-secondary-500",
  },
  upcoming: {
    dot: "bg-primary-300",
    status: "text-primary-300",
  },
  neutral: {
    dot: "bg-tertiary-500",
    status: "text-tertiary-400",
  },
};

export const HealthRecordItem = ({record}: {record: HealthRecord}) => {
  const {title, status, description, detail, date, tone} = record;
  const tones = TONE_STYLES[tone];

  return (
    <div className="flex gap-3 rounded-lg bg-tertiary-900 p-3.5">
      <div className={cn("mt-2 size-2 shrink-0 rounded-full", tones.dot)} />

      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-1">
          <Heading variant="subtitle.4">{title}</Heading>
          <Text className="text-tertiary-500" variant="body.1">
            {description}
          </Text>
          {detail ? (
            <Text className="text-tertiary-500" variant="body.1">
              {detail}
            </Text>
          ) : null}
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1 text-right">
          <Text className={tones.status} variant="caption.1.bold">
            {status}
          </Text>
          {date ? (
            <Text className="text-tertiary-500" variant="caption.1">
              {date}
            </Text>
          ) : null}
        </div>
      </div>
    </div>
  );
};
