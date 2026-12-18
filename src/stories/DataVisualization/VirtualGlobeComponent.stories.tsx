import type { JSX } from "react";

import VirtualGlobeComponent from "@components/DataVisualization/VirtualGlobeComponent";

// ===== Test Cases ============================================================

/**
 * Renders the component in a default style.
 *
 * @returns A {@link JSX.Element} React component.
 */
export function Default(): JSX.Element {
    return <VirtualGlobeComponent />;
}
