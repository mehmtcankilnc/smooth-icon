import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPuzzle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M10.1 2.5a2.85 2.85 0 0 1 2.85 2.85v.528c0 .233.189.422.422.422h1.953A2.375 2.375 0 0 1 17.7 8.675v1.953c0 .233.189.422.422.422h.528a2.85 2.85 0 0 1 0 5.7h-.528a.42.42 0 0 0-.422.422v1.953a2.375 2.375 0 0 1-2.375 2.375H13.01a1.53 1.53 0 0 1-1.484-1.9l.014-.057a1.484 1.484 0 1 0-2.878 0l.014.057a1.53 1.53 0 0 1-1.484 1.9H5.3A2.85 2.85 0 0 1 2.5 18.701V16.81a1.53 1.53 0 0 1 1.9-1.484l.057.014a1.483 1.483 0 1 0 0-2.878l-.057.014a1.53 1.53 0 0 1-1.9-1.484V8.675A2.375 2.375 0 0 1 4.875 6.3h1.953a.42.42 0 0 0 .422-.422V5.35A2.85 2.85 0 0 1 10.1 2.5"
    />
  </Svg>
);
export default SvgPuzzle;
