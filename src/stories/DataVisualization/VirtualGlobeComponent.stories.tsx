import type { Meta } from "@storybook/react-vite";
import type { JSX } from "react";

import VirtualGlobeComponent from "@components/DataVisualization/VirtualGlobeComponent";

/**
 * Register the component for Storybook to pull.
 */
export default { component: VirtualGlobeComponent } satisfies Meta<
    typeof VirtualGlobeComponent
>;

// ===== Test Cases ============================================================

/**
 * Renders the component in a default style.
 *
 * @returns A {@link JSX.Element} React component.
 */
export function Default(): JSX.Element {
    return <VirtualGlobeComponent />;
}
