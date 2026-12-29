"use client";

import Link from "next/link";
import {ArrowLeft} from "lucide-react";
import {useRouter} from "next/navigation";

import {Button} from "@/shared/components/button/button";
import {Container} from "@/shared/components/container/container";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";

interface HeaderSectionProps {
  title: string;
  subtitle: string;
  button?: {
    label: string;
    href: string;
    icon: React.ReactNode;
  };
  hasArrowBack?: boolean;
}

export const HeaderSection = ({title, subtitle, button, hasArrowBack}: HeaderSectionProps) => {
  const router = useRouter();

  return (
    <Container>
      <div className="flex items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-3">
          {hasArrowBack && (
            <Button className="p-4" size="xs" variant="ghost" onClick={() => router.back()}>
              <ArrowLeft size={21} />
            </Button>
          )}
          <div className="flex flex-col gap-1">
            <Heading variant="title.2">{title}</Heading>
            <Text className="text-tertiary-400">{subtitle}</Text>
          </div>
        </div>

        {button && (
          <Button asChild className="gap-1" variant="primary">
            <Link href={button.href}>
              {button.icon} {button.label}
            </Link>
          </Button>
        )}
      </div>
    </Container>
  );
};
