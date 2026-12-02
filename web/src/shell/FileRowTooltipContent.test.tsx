import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { FileRowTooltipContent } from "./FileRowTooltipContent";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("FileRowTooltipContent", () => {
  it("shows path, status, diff, size, and edited time", () => {
    vi.spyOn(Date.prototype, "toLocaleString").mockReturnValue("Nov 14, 10:13 PM");
    const { container } = render(
      <FileRowTooltipContent
        path="src/deep/app.ts"
        status="modified"
        linesAdded={18}
        linesRemoved={6}
        modifiedAt={1_700_000_000}
        bytes={2048}
      />,
    );

    expect(screen.getByText("src/deep/app.ts")).toBeInTheDocument();
    expect(container).toHaveTextContent("Modified · +18 −6 · 2.0 KB");
    expect(container).toHaveTextContent(/Edited .* · Nov 14, 10:13 PM/);
  });

  it("omits the details and edited lines when nothing is known", () => {
    const { container } = render(
      <FileRowTooltipContent path="notes.txt" modifiedAt={null} bytes={null} />,
    );

    expect(container).toHaveTextContent(/^notes\.txt$/);
  });
});
