import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSettingsOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 9.167a3 3 0 1 1 0 6 3 3 0 0 1 0-6m0 1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M9.606 4.557c.687-2.41 4.101-2.41 4.789 0a2.49 2.49 0 0 0 2.999 1.731c2.43-.61 4.137 2.348 2.394 4.147l-.164.187a2.49 2.49 0 0 0 .164 3.276c1.688 1.744.139 4.573-2.169 4.195l-.225-.047a2.49 2.49 0 0 0-3 1.731l-.072.219c-.825 2.188-4.05 2.115-4.716-.219a2.49 2.49 0 0 0-3-1.731l-.225.047c-2.307.378-3.856-2.451-2.169-4.195a2.49 2.49 0 0 0 .164-3.276l-.164-.187c-1.742-1.8-.035-4.756 2.395-4.147a2.49 2.49 0 0 0 2.919-1.496zm3.346.41c-.273-.957-1.63-.957-1.904 0a3.99 3.99 0 0 1-4.807 2.776c-.965-.241-1.643.933-.95 1.649a3.99 3.99 0 0 1 0 5.55c-.693.716-.015 1.89.95 1.649a3.99 3.99 0 0 1 4.807 2.775c.273.957 1.63.957 1.904 0a3.99 3.99 0 0 1 4.807-2.775c.966.242 1.644-.933.951-1.649a3.99 3.99 0 0 1 0-5.55c.693-.716.015-1.89-.951-1.649a3.99 3.99 0 0 1-4.807-2.775"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgSettingsOutlined;
