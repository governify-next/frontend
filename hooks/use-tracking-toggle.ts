import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { toggleAutomaticTrackingForVersion } from "@/data/agreements/actions";
import {
  CollectionPermission,
  IAgreementCollectionWithActions,
  IAgreementVersion,
} from "@/types/agreement";
import { getValidityEnd } from "@/lib/utils/validity";

export function useTrackingToggle(orgName: string) {
  const router = useRouter();

  const canToggleTracking = (
    collection: IAgreementCollectionWithActions,
    version: IAgreementVersion,
  ) =>
    collection.allowedActions[CollectionPermission.AUTO_TRACKING] &&
    getValidityEnd(version.contract.validity) > new Date();

  const toggleTracking = async (
    collection: IAgreementCollectionWithActions,
    versionNumber: number,
    start: boolean,
  ) => {
    const result = await toggleAutomaticTrackingForVersion(
      start,
      orgName,
      collection.scopeId,
      collection._id,
      versionNumber,
    );
    router.refresh();
    if (!result.ok) {
      toast.error(
        `Failed to ${start ? "start" : "stop"} tracking. Please try again.`,
      );
      return;
    }
    toast.success(`Tracking ${start ? "started" : "stopped"} successfully.`);
  };

  return { canToggleTracking, toggleTracking };
}
