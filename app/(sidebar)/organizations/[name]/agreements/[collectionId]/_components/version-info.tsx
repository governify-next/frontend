"use client";

import { useQueryStates } from "nuqs";
import {
  ArrowRight,
  Ban,
  CalendarOff,
  CalendarSync,
  Check,
  ChevronDown,
  ExternalLink,
  Globe,
  Minus,
  PlayIcon,
  Plus,
  PowerOff,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  CalculationState,
  CollectionPermission,
  IAgreementCollectionWithActions,
  IAgreementVersion,
  ISignature,
} from "@/types/agreement";
import { formatReadableDate } from "@/lib/utils/formatter";
import { getValidityEnd } from "@/lib/utils/validity";
import {
  generateStatesForVersion,
  terminateAgreementVersion,
  toggleAutomaticTrackingForVersion,
} from "@/data/agreements/actions";
import { toast } from "sonner";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { TransitionStartFunction, useState } from "react";
import { cn } from "@/lib/utils/cn";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { ManualStatesDialog } from "./manual-states-dialog";
import { AgreementVersionSignatures } from "./signatures";
import { Result } from "@/lib/utils/fetcher";
import { IComplianceData, IComplianceState } from "@/types/compliance";
import {
  agreementVersionSearchParams,
  serializeAgreementVersionSearchParams,
} from "../search-params";

export function AgreementVersionInfo({
  collection,
  version,
  orgName,
  calculationState,
  signatures,
  range,
  compliance,
  getState,
  startTransition,
  onZoom,
  showIdentifiers,
  grafanaUrl,
}: {
  collection: IAgreementCollectionWithActions;
  version: IAgreementVersion;
  orgName: string;
  calculationState: CalculationState;
  signatures: ISignature[];
  range: { from: Date; to: Date };
  compliance: Promise<Result<IComplianceData>>;
  getState: (stateId: string) => Promise<Result<IComplianceState>>;
  startTransition: TransitionStartFunction;
  onZoom: (range: { from: Date; to: Date }) => void;
  showIdentifiers: boolean;
  grafanaUrl: string | null;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [searchParams, setSearchParams] = useQueryStates(
    agreementVersionSearchParams,
  );
  const [openTerminateDialog, setOpenTerminateDialog] = useState(false);
  const [openFetchStatesDialog, setOpenFetchStatesDialog] = useState(false);

  const { allowedActions } = collection;
  const versions = collection.agreementVersions;
  const activeNumber = collection.auditableVersionNumber;
  const isActive = version.versionNumber === activeNumber;

  // Check if version is terminated for showing the toggle buttons
  const end = getValidityEnd(version.contract.validity);

  const enabledToggle = end > new Date();

  const handleToggle = async (start: boolean) => {
    const result = await toggleAutomaticTrackingForVersion(
      start,
      orgName,
      collection.scopeId,
      collection._id,
      version.versionNumber,
    );
    if (!result.ok) {
      toast.error(
        `Failed to ${start ? "start" : "stop"} tracking. Please try again.`,
      );
      router.refresh();
      return;
    }
    router.refresh();
    toast.success(`Tracking ${start ? "started" : "stopped"} successfully.`);
  };

  const handleTerminateVersion = async () => {
    const result = await terminateAgreementVersion(
      orgName,
      collection.scopeId,
      collection._id,
    );
    if (!result.ok) {
      toast.error("Failed to terminate the active version. Please try again.");
      return;
    }
    toast.success(`Version ${version.versionNumber} terminated successfully.`);
    router.refresh();
  };

  const groupedSignatures = Map.groupBy(
    signatures,
    (signature) => signature.guarantee.name,
  );

  const generateStates = async (data: {
    startDate: Date;
    endDate: Date;
    replaceExisting: boolean;
  }) => {
    const result = await generateStatesForVersion(
      orgName,
      collection.scopeId,
      collection._id,
      version.versionNumber,
      data,
    );
    if (!result.ok) {
      toast.error("Failed to collect data. Please try again.");
      return false;
    }
    toast.success(`Data collected successfully.`);
    router.refresh();
    return true;
  };

  const enableRunningOptions =
    enabledToggle &&
    (calculationState === CalculationState.ALL_TASKS_ENABLED ||
      calculationState === CalculationState.SOME_TASKS_DISABLED);

  return (
    <>
      <Card className="pt-0">
        <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b bg-muted/50 pt-4 pb-4!">
          <div className="flex items-center gap-2">
            <CardTitle className="hidden @5xl/main:inline">Viewing</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="grow">
                  Version {version.versionNumber}
                  {isActive && <Badge variant="secondary">Active</Badge>}
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-auto">
                {[...versions].reverse().map((candidate) => {
                  const isCurrent =
                    candidate.versionNumber === version.versionNumber;

                  return (
                    <DropdownMenuItem
                      key={candidate.versionNumber}
                      disabled={isCurrent}
                      onClick={() =>
                        setSearchParams(
                          {
                            version: candidate.versionNumber,
                            from: null,
                            to: null,
                          },
                          { shallow: false, startTransition },
                        )
                      }
                    >
                      Version {candidate.versionNumber}
                      <span className="ml-auto flex items-center gap-2">
                        {candidate.versionNumber === activeNumber && (
                          <Badge variant="secondary">Active</Badge>
                        )}
                        {isCurrent && <Check />}
                      </span>
                    </DropdownMenuItem>
                  );
                })}
              </DropdownMenuContent>
            </DropdownMenu>
            <CardTitle className="hidden @4xl/main:inline">
              of {collection.agreementVersions.length}
            </CardTitle>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {enabledToggle && (
              <div className="items-center gap-2 hidden @5xl/main:flex">
                <span
                  className={cn(
                    "size-1.5 rounded-full",
                    calculationState === CalculationState.NO_TASKS
                      ? "bg-red-600"
                      : "bg-green-600",
                  )}
                  aria-hidden
                />
                <span className="text-xs text-muted-foreground">
                  {calculationState === CalculationState.NO_TASKS
                    ? "No tasks running"
                    : calculationState === CalculationState.ALL_TASKS_ENABLED
                      ? "All tasks running"
                      : "Some tasks running"}
                </span>
              </div>
            )}
            {allowedActions[CollectionPermission.AUTO_TRACKING] &&
              enabledToggle &&
              calculationState === CalculationState.NO_TASKS && (
                <Button
                  variant="outline"
                  title="Start tracking"
                  aria-label="Start tracking"
                  onClick={() => handleToggle(true)}
                >
                  <CalendarSync />
                  <ResponsiveLabel label="Start tracking" shortLabel="Start" />
                </Button>
              )}
            {allowedActions[CollectionPermission.AUTO_TRACKING] &&
              enableRunningOptions && (
                <Button
                  variant="outline"
                  title="Stop tracking"
                  aria-label="Stop tracking"
                  onClick={() => handleToggle(false)}
                >
                  <CalendarOff />
                  <ResponsiveLabel label="Stop tracking" shortLabel="Stop" />
                </Button>
              )}
            {allowedActions[CollectionPermission.TRACK_PERIOD] && (
              <Button
                variant="outline"
                title="Track period"
                aria-label="Track period"
                onClick={() => setOpenFetchStatesDialog(true)}
              >
                <PlayIcon />
                <ResponsiveLabel label="Track period" shortLabel="Track" />
              </Button>
            )}
            {grafanaUrl && (
              <Button
                variant="outline"
                title="Open in Grafana"
                aria-label="Open in Grafana"
                asChild
              >
                <a href={grafanaUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink />
                  <ResponsiveLabel
                    label="Open in Grafana"
                    shortLabel="Grafana"
                  />
                </a>
              </Button>
            )}
            <Button
              variant="outline"
              title="New version"
              aria-label="New version"
              asChild
            >
              <Link
                href={serializeAgreementVersionSearchParams(
                  `${pathname}/new-version`,
                  searchParams,
                )}
              >
                <Plus />
                <ResponsiveLabel label="New version" shortLabel="Version" />
              </Link>
            </Button>
            {allowedActions[CollectionPermission.TERMINATE_VERSION] &&
              isActive && (
                <Button
                  variant="destructive"
                  title="Terminate version"
                  aria-label="Terminate version"
                  onClick={() => setOpenTerminateDialog(true)}
                >
                  <PowerOff />
                  <ResponsiveLabel
                    label="Terminate version"
                    shortLabel="Terminate"
                  />
                </Button>
              )}
          </div>
        </CardHeader>
        <CardContent className="border-b pb-(--card-spacing)">
          <AgreementVersionDetails version={version} />
        </CardContent>
        <div>
          <CardHeader>
            <div className="flex flex-col gap-2 @2xl/main:flex-row @2xl/main:items-center @2xl/main:gap-1">
              <div className="flex items-center gap-1">
                <CardTitle>Guarantees</CardTitle>
                <Badge variant="secondary">{groupedSignatures.size}</Badge>
              </div>
              <Minus
                className="size-4 text-muted-foreground hidden @2xl/main:inline"
                strokeWidth={2}
              />
              <CardDescription>
                Here you can find the guarantees included in this agreement
                version. Click on one to see its objective and metrics.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <AgreementVersionSignatures
              key={version.versionNumber}
              groupedSignatures={groupedSignatures}
              timezone={version.contract.validity.timezone}
              validity={{
                initial: new Date(version.contract.validity.initial),
                end,
              }}
              versionNumber={version.versionNumber}
              range={range}
              compliance={compliance}
              getState={getState}
              onZoom={onZoom}
              showIdentifiers={showIdentifiers}
            />
          </CardContent>
        </div>
      </Card>
      <ConfirmDialog
        open={openTerminateDialog}
        onOpenChange={() => setOpenTerminateDialog(false)}
        title="Terminate the active version?"
        icon={<Ban />}
        description="This will terminate the currently auditable version."
        onConfirm={handleTerminateVersion}
        confirmText="Confirm"
      />
      <ManualStatesDialog
        open={openFetchStatesDialog}
        onOpenChange={setOpenFetchStatesDialog}
        onGenerate={generateStates}
      />
    </>
  );
}

function ResponsiveLabel({
  label,
  shortLabel,
}: {
  label: string;
  shortLabel: string;
}) {
  return (
    <>
      <span className="hidden @7xl/main:inline">{label}</span>
      <span className="hidden @4xl/main:inline @7xl/main:hidden">
        {shortLabel}
      </span>
    </>
  );
}

function AgreementVersionDetails({ version }: { version: IAgreementVersion }) {
  const validity = version.contract.validity;
  return (
    <div className="grid grid-cols-1 gap-8 @4xl/main:grid-cols-[1fr_2fr_1fr]">
      <div className="flex justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase text-muted-foreground">
            Template
          </span>
          <span>{version.contract.agreementTemplateName}</span>
        </div>
        <Separator orientation="vertical" className="hidden @4xl/main:block" />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <span className="text-xs font-medium uppercase text-muted-foreground">
            Validity
          </span>
          <div className="flex flex-col items-start gap-1 @md/main:flex-row @md/main:items-center @md/main:gap-2">
            <span>
              {formatReadableDate(validity.initial, validity.timezone)}
            </span>
            <ArrowRight className="size-4 rotate-90 text-muted-foreground @md/main:rotate-0" />
            <span>{formatReadableDate(validity.end, validity.timezone)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Globe className="size-4 text-muted-foreground" />
            <span className="text-xs font-medium text-muted-foreground">
              {validity.timezone}
            </span>
          </div>
        </div>
        <Separator orientation="vertical" className="hidden @4xl/main:block" />
      </div>
      <div className="flex flex-col gap-2">
        <span className="text-xs font-medium uppercase text-muted-foreground">
          Early Termination
        </span>
        <span>
          {formatReadableDate(
            validity.earlyTermination,
            validity.timezone,
            "None",
          )}
        </span>
      </div>
    </div>
  );
}
