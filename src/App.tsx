import { useState, useRef, useCallback } from "react";
import { Streamdown } from "streamdown";
import { code } from "@streamdown/code";
import html2canvas from "html2canvas-pro";
import { jsPDF } from "jspdf";
import "streamdown/styles.css";

const DEFAULT_MD = `# Hello World

This is a **markdown to PDF** converter built with [Streamdown](https://streamdown.ai).

## Features

- Live preview as you type
- Syntax-highlighted code blocks
- Export to PDF via print

## Code Example

\`\`\`typescript
function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet("World"));
\`\`\`

## Table

| Feature     | Status |
|-------------|--------|
| Markdown    | Done   |
| PDF Export  | Done   |
| Dark Mode   | Done   |

---

> "Simplicity is the ultimate sophistication." — Leonardo da Vinci
`;

export default function App() {
  const [markdown, setMarkdown] = useState(DEFAULT_MD);
  const [dark, setDark] = useState(false);
  const [exporting, setExporting] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  const handleExport = useCallback(async () => {
    if (!previewRef.current || exporting) return;
    setExporting(true);
    try {
      const margin = { top: 12, right: 16, bottom: 12, left: 16 };
      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: dark ? "#0a0a0a" : "#ffffff",
      });
      const imageData = canvas.toDataURL("image/jpeg", 0.98);

      const pdf = new jsPDF({ unit: "mm", format: "letter", orientation: "portrait" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const contentWidth = pageWidth - margin.left - margin.right;
      const contentHeight = pageHeight - margin.top - margin.bottom;
      const imageHeight = (canvas.height * contentWidth) / canvas.width;

      let remainingHeight = imageHeight;
      let yOffset = margin.top;

      pdf.addImage(imageData, "JPEG", margin.left, yOffset, contentWidth, imageHeight, undefined, "FAST");
      remainingHeight -= contentHeight;

      while (remainingHeight > 0) {
        pdf.addPage("letter", "portrait");
        yOffset = margin.top - (imageHeight - remainingHeight);
        pdf.addImage(imageData, "JPEG", margin.left, yOffset, contentWidth, imageHeight, undefined, "FAST");
        remainingHeight -= contentHeight;
      }

      pdf.save("document.pdf");
    } finally {
      setExporting(false);
    }
  }, [dark, exporting]);

  return (
    <div className={`${dark ? "dark" : ""} h-full`}>
      <div className="flex h-full flex-col bg-background text-foreground">
        {/* Toolbar */}
        <header className="flex items-center justify-between border-b border-border px-4 py-2">
          <h1 className="text-lg font-semibold tracking-tight">md to pdf</h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDark((d) => !d)}
              className="rounded-md border border-border px-3 py-1 text-sm hover:bg-accent"
            >
              {dark ? "Light" : "Dark"}
            </button>
            <button
              onClick={handleExport}
              disabled={exporting}
              className="rounded-md bg-primary px-3 py-1 text-sm text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {exporting ? "Exporting..." : "Download PDF"}
            </button>
          </div>
        </header>

        {/* Editor + Preview */}
        <div className="flex min-h-0 flex-1">
          {/* Editor */}
          <div className="flex w-1/2 flex-col border-r border-border">
            <textarea
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              spellCheck={false}
              className="flex-1 resize-none bg-transparent p-4 font-mono text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
              placeholder="Type your markdown here..."
            />
          </div>

          {/* Preview */}
          <div className="w-1/2 overflow-auto p-6">
            <div ref={previewRef}>
              <Streamdown plugins={{ code }}>{markdown}</Streamdown>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
