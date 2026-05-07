import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronUpSquircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 2.002c2.178.012 3.356.108 4.125.877s.865 1.947.877 4.125L22 8v8c0 2.651 0 4.06-.724 4.95l-.155.171c-.769.769-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155C2 20.242 2 18.828 2 16V8l.002-.996c.012-2.178.108-3.356.877-4.125C3.758 2 5.172 2 8 2h8zM12 8.388c-.664 0-1.208.286-1.72.692-.37.294-.773.69-1.23 1.161l-.477.495L5.46 13.98a.75.75 0 0 0 1.082 1.04l3.114-3.245c.693-.721 1.161-1.206 1.557-1.52.379-.3.6-.367.788-.367s.41.067.788.367c.396.314.864.799 1.557 1.52l3.114 3.245a.75.75 0 0 0 1.082-1.04l-3.114-3.244-.023-.022c-.652-.68-1.195-1.246-1.684-1.634-.512-.406-1.056-.692-1.72-.692"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgChevronUpSquircle;
