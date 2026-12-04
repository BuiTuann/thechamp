"use client";

import { ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import ContactPopup from "./ContactPopup";

type CTAButtonProps = {
  children: ReactNode;
  className?: string;
};

export default function CTAButton({
  children,
  className = "",
}: CTAButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className={`
          px-6
          py-3
          text-sm
          uppercase
          tracking-wide
          ${className}
        `}
      >
        {children}
      </Button>

      {isOpen && (
        <ContactPopup
          onClose={() => setIsOpen(false)}
        />
      )}
    </>
  );
}