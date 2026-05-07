import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSettings = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12 10.667a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M9.605 4.557c.688-2.409 4.102-2.409 4.79 0a2.49 2.49 0 0 0 2.998 1.731c2.43-.609 4.137 2.348 2.395 4.148l-.164.186a2.49 2.49 0 0 0 .164 3.277c1.688 1.743.139 4.573-2.169 4.194l-.226-.047a2.49 2.49 0 0 0-2.999 1.732l-.072.218c-.826 2.188-4.05 2.115-4.717-.218a2.49 2.49 0 0 0-2.999-1.732l-.225.047c-2.307.378-3.856-2.451-2.17-4.194a2.49 2.49 0 0 0 .165-3.277l-.164-.186c-1.742-1.8-.035-4.756 2.394-4.148a2.49 2.49 0 0 0 2.92-1.496zM12 9.167A3 3 0 1 0 12 15.168a3 3 0 0 0-.001-6"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgSettings;
