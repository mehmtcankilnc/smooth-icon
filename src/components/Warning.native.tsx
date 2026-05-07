import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgWarning = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M19.06 12c2.353 4 3.53 6 2.647 7.5l-.087.137c-.823 1.187-2.713 1.34-6.2 1.36L13.766 21h-3.53c-4.706 0-7.06 0-7.942-1.5-.772-1.312.033-3.008 1.822-6.09L4.941 12l1.764-3C9.058 5 10.235 3 12 3l.164.006c1.675.121 2.851 2.12 5.13 5.994zm-5.787 5.25c0-.69-.57-1.25-1.273-1.25s-1.274.56-1.274 1.25.57 1.25 1.274 1.25c.703 0 1.273-.56 1.273-1.25m-.508-9.5A.76.76 0 0 0 12 7a.757.757 0 0 0-.764.75v6.5c0 .414.342.75.764.75a.76.76 0 0 0 .765-.75z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgWarning;
