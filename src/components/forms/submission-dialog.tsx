"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export type SubmissionStatus = "success" | "error" | null;

type Copy = { title: string; description: React.ReactNode };

type SubmissionDialogProps = {
  status: SubmissionStatus;
  onClose: () => void;
  success: Copy;
  error: Copy;
};

export function SubmissionDialog({ status, onClose, success, error }: SubmissionDialogProps) {
  // Keep showing the last status while the dialog animates closed.
  const [shown, setShown] = useState<Exclude<SubmissionStatus, null>>("success");
  if (status && status !== shown) setShown(status);

  const copy = shown === "success" ? success : error;
  const Icon = shown === "success" ? Check : X;

  return (
    <Dialog open={status !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="max-w-[380px] rounded-xl px-[34px] py-[38px] text-center shadow-elevated sm:max-w-[380px]"
      >
        <div
          className={cn(
            "mx-auto mb-[18px] grid size-[62px] place-items-center rounded-full",
            shown === "success" ? "bg-[#e7f6ea] text-success" : "bg-[#fdecec] text-destructive",
          )}
        >
          <Icon className="size-7" strokeWidth={2.4} aria-hidden="true" />
        </div>
        <DialogTitle className="font-heading text-[21px] font-semibold text-navy">{copy.title}</DialogTitle>
        <DialogDescription className="text-sm text-subtle">{copy.description}</DialogDescription>
        <DialogClose asChild>
          <Button variant="brand-outline" size="cta" className="mx-auto mt-3">
            Close
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
