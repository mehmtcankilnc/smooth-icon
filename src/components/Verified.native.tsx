import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgVerified = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M9.605 4.557c.688-2.409 4.102-2.409 4.79 0a2.49 2.49 0 0 0 2.998 1.731c2.43-.609 4.137 2.348 2.395 4.148l-.164.186a2.49 2.49 0 0 0 .164 3.277c1.688 1.743.139 4.573-2.169 4.194l-.226-.047a2.49 2.49 0 0 0-2.999 1.732l-.072.218c-.826 2.188-4.05 2.115-4.717-.218a2.49 2.49 0 0 0-2.999-1.732l-.225.047c-2.307.378-3.856-2.451-2.17-4.194a2.49 2.49 0 0 0 .165-3.277l-.164-.186c-1.742-1.8-.035-4.756 2.394-4.148a2.49 2.49 0 0 0 2.92-1.496zm5.833 4.833a.75.75 0 0 0-1.046.172l-3.244 4.517-1.534-2.176a.751.751 0 0 0-1.227.865l1.715 2.431a1.267 1.267 0 0 0 2.083.01l3.425-4.772a.75.75 0 0 0-.172-1.047"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgVerified;
