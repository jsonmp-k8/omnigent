import type { WorkspaceChangedFile } from "@/hooks/useWorkspaceChangedFiles";
import {
  formatBytes,
  formatEditedAbsolute,
  formatEditedRelative,
  gitStatusLabel,
} from "./fileStatusUtils";

interface FileRowTooltipContentProps {
  path: string;
  status?: WorkspaceChangedFile["status"];
  linesAdded?: number | null;
  linesRemoved?: number | null;
  modifiedAt: number | null;
  bytes: number | null;
}

/** A workspace file row's metadata, rendered inside its `useCursorTooltip`. */
export function FileRowTooltipContent({
  path,
  status,
  linesAdded,
  linesRemoved,
  modifiedAt,
  bytes,
}: FileRowTooltipContentProps) {
  const diff = [
    linesAdded !== null && linesAdded !== undefined ? `+${linesAdded}` : null,
    linesRemoved !== null && linesRemoved !== undefined ? `−${linesRemoved}` : null,
  ]
    .filter(Boolean)
    .join(" ");
  const details = [
    status ? gitStatusLabel(status) : null,
    diff || null,
    bytes !== null ? formatBytes(bytes) : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="min-w-0 space-y-0.5 text-xs">
      <div className="font-medium">{path}</div>
      {details && <div className="text-muted-foreground">{details}</div>}
      {modifiedAt !== null && (
        <div className="text-muted-foreground">
          Edited {formatEditedRelative(modifiedAt)} · {formatEditedAbsolute(modifiedAt)}
        </div>
      )}
    </div>
  );
}
