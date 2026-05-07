import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgVerifiedOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14.392 9.562a.75.75 0 0 1 1.046-.172c.336.241.413.71.172 1.047l-3.425 4.771c-.52.726-1.569.72-2.083-.009l-1.714-2.43a.751.751 0 0 1 1.226-.866l1.534 2.176z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M9.605 4.557c.688-2.409 4.102-2.409 4.79 0a2.49 2.49 0 0 0 2.998 1.731c2.43-.609 4.137 2.348 2.395 4.148l-.164.186a2.49 2.49 0 0 0 .164 3.277c1.688 1.743.139 4.573-2.169 4.194l-.226-.047a2.49 2.49 0 0 0-2.999 1.732l-.072.218c-.826 2.188-4.05 2.115-4.717-.218a2.49 2.49 0 0 0-2.999-1.732l-.225.047c-2.307.378-3.856-2.451-2.17-4.194a2.49 2.49 0 0 0 .165-3.277l-.164-.186c-1.742-1.8-.035-4.756 2.394-4.148a2.49 2.49 0 0 0 2.92-1.496zm3.347.41c-.273-.956-1.63-.956-1.904 0A3.99 3.99 0 0 1 6.24 7.744c-.965-.241-1.643.933-.951 1.649a3.99 3.99 0 0 1 0 5.55c-.692.716-.014 1.89.951 1.649a3.99 3.99 0 0 1 4.807 2.775c.273.957 1.63.957 1.904 0a3.99 3.99 0 0 1 4.807-2.775c.965.242 1.643-.933.95-1.649a3.99 3.99 0 0 1 0-5.55c.693-.716.015-1.89-.95-1.649a3.99 3.99 0 0 1-4.807-2.775"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgVerifiedOutlined;
