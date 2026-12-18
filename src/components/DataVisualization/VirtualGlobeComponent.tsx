import type { JSX } from "react";

// ===== Definition ============================================================

/**
 * Definition for a virtual globe component, a form of data visualization that
 * places points on a globe.
 *
 * @returns A {@link JSX.Element} React component.
 */
export default function VirtualGlobeComponent(): JSX.Element {
    return (
        <canvas
            height={360}
            width={640}
        />
    );
}
