import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronUpCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 6.388c-.664 0-1.208.286-1.72.692-.37.294-.773.69-1.23 1.161l-.477.495L5.46 13.98a.75.75 0 0 0 1.082 1.04l3.114-3.245c.693-.721 1.161-1.206 1.557-1.52.379-.3.6-.367.788-.367s.41.067.788.367c.396.314.864.799 1.557 1.52l3.114 3.245a.75.75 0 0 0 1.082-1.04l-3.114-3.244-.023-.022c-.652-.68-1.195-1.246-1.684-1.634-.512-.406-1.056-.692-1.72-.692"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgChevronUpCircle;
