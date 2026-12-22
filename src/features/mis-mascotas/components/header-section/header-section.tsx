"use client";

import Link from "next/link";
import {Plus} from "lucide-react";

import {Button} from "@/shared/components/button/button";
import {Container} from "@/shared/components/container/container";
import {Heading} from "@/shared/components/heading/heading";
import {Text} from "@/shared/components/text/text";
import {ROUTES} from "@/shared/lib/route";

interface HeaderSectionProps {
  title: string;
  subtitle: string;
  button?: {
    label: string;
    href: string;
    icon: React.ReactNode;
  };
}

export const HeaderSection = ({title, subtitle, button}: HeaderSectionProps) => {
  return (
    <Container>
      <div className="flex items-center justify-between gap-2 pb-4">
        <div>
          <Heading variant="title.2">{title}</Heading>
          <Text className="text-tertiary-400">{subtitle}</Text>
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
