import { Highlight } from "solid-highlight";
import "~/lib/prism";
import "prismjs/components/prism-typescript";

// Decorative snippet (from the CHLM Dashboard) blurred behind the home page hero.
const SNIPPET = `if (workdayIdParam) {
  const workdayId = parseInt(workdayIdParam, 10);
  if (!isNaN(workdayId)) {
    // Auto-expand the workday
    const currentExpanded = new Set(expandedRows.value);
    currentExpanded.add(workdayId);
    expandedRows.value = currentExpanded;
  }
}
if (haulIdParam) {
  const haulId = parseInt(haulIdParam, 10);
  if (!isNaN(haulId)) {
    // Set the haul to highlight
    highlightHaulId.value = haulId;

    // Remove highlight after 3 seconds
    setTimeout(() => {
      highlightHaulId.value = null;
    }, 3000);
  }
}
`;

export default function CodeBlock() {
	return (
		<div class="select-none cursor-default opacity-70 animate-[fadein_500ms_ease]">
			<Highlight language="typescript">{SNIPPET}</Highlight>
		</div>
	);
}
