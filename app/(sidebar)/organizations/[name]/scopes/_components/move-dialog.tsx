"use client";

import { useMemo, useState } from "react";
import { ChevronRight, FolderOpen } from "lucide-react";

import { IScopeNode } from "@/types/scope";
import { cn } from "@/lib/utils/cn";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { indexScopeTree, ScopeBreadcrumb } from "./breadcrumb";
import { FolderIcon } from "./folder-icon";

export function MoveScopeDialog({
  scope,
  tree,
  open,
  onOpenChange,
  onMove,
}: {
  scope: IScopeNode;
  tree: IScopeNode[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onMove: (newParentId: string | null) => Promise<boolean>;
}) {
  const [browsingId, setBrowsingId] = useState<string | null>(null); // folder shown in the dialog (null = root)
  const [selectedId, setSelectedId] = useState<string | null>(null); // selected row within the browsed folder
  const [moving, setMoving] = useState(false);

  const byId = useMemo(() => indexScopeTree(tree), [tree]);

  const browsing = browsingId ? (byId.get(browsingId) ?? null) : null;
  const rows = (browsing ? browsing.children : tree)
    .filter((node) => node._id !== scope._id) // hiding the moved folder to make its whole subtree unreachable
    .sort(
      (a, b) => a.type.localeCompare(b.type) || a.name.localeCompare(b.name),
    );

  // Destination = selected row, or the folder being browsed when nothing is selected.
  const destinationId = selectedId ?? browsingId;
  const destinationName = destinationId
    ? (byId.get(destinationId)?.name ?? "")
    : "All folders";
  const isNoop = destinationId === (scope.parentId ?? null); // moving where it already lives

  const currentLocation = scope.parentId
    ? (byId.get(scope.parentId)?.name ?? "")
    : "All folders";

  const browseTo = (id: string | null) => {
    setBrowsingId(id);
    setSelectedId(null);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) browseTo(null); // reopening always starts at root
    onOpenChange(open);
  };

  const handleConfirm = async () => {
    setMoving(true);
    const ok = await onMove(destinationId);
    setMoving(false);
    if (ok) handleOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="flex max-h-[85dvh] flex-col sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Move {scope.name} to a new folder</DialogTitle>
          <DialogDescription className="inline-flex flex-wrap items-center gap-1.5">
            Current location:
            <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5">
              <FolderIcon className="size-3.5" />
              <strong>{currentLocation}</strong>
            </span>
          </DialogDescription>
        </DialogHeader>

        <ScopeBreadcrumb
          byId={byId}
          currentId={browsingId}
          onNavigate={browseTo}
        />

        <div className="flex h-72 flex-col gap-1 overflow-y-auto">
          {rows.length === 0 ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <FolderOpen />
                </EmptyMedia>
                <EmptyTitle>No subfolders</EmptyTitle>
                <EmptyDescription>
                  You can move the folder here or browse to another one.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            rows.map((row) => (
              <div
                key={row._id}
                role="button"
                tabIndex={0}
                title={row.name}
                onClick={() => setSelectedId(row._id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(row._id);
                  }
                }}
                className={cn(
                  "flex items-center gap-2 rounded-md p-2 outline-none transition-colors duration-100 hover:bg-muted/50 focus-visible:ring-[3px] focus-visible:ring-ring/50",
                  selectedId === row._id && "bg-accent hover:bg-accent",
                )}
              >
                <FolderIcon className="w-6 shrink-0" />
                <span className="truncate text-sm">{row.name}</span>
                <span className="ml-auto text-xs text-muted-foreground">
                  {row.type}
                </span>
                <Button
                  variant="outline"
                  size="icon-xs"
                  className="hover:bg-primary hover:text-primary-foreground"
                  aria-label={`Open ${row.name}`}
                  onClick={(e) => {
                    e.stopPropagation(); // navigate without selecting the row
                    browseTo(row._id);
                  }}
                >
                  <ChevronRight />
                </Button>
              </div>
            ))
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => handleOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled={isNoop || moving} onClick={handleConfirm}>
            Move to &quot;{destinationName}&quot;
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
