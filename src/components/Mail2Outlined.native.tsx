import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMail2Outlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M15.9 4c2.758 0 4.136 0 4.993.853s.857 2.225.857 4.97v4.854c0 2.745 0 4.117-.857 4.97s-2.235.853-4.993.853H8.1c-2.585 0-3.959 0-4.826-.702l-.167-.151c-.857-.853-.857-2.225-.857-4.97V9.824c0-2.574 0-3.941.706-4.805l.15-.166C3.965 4 5.343 4 8.1 4zM4.759 18.893q.14.03.326.057c.677.09 1.595.094 3.015.094h7.8c1.42 0 2.338-.003 3.015-.094q.186-.026.325-.057l-5.444-6.195a3.67 3.67 0 0 1-3.593 0zm10.221-7.058 5.2 5.917q.008-.036.013-.075c.091-.673.095-1.587.095-3V9.824c0-.858-.005-1.53-.026-2.078zM3.737 7.745c-.021.548-.025 1.221-.025 2.079v4.853c0 1.413.004 2.327.095 3l.011.075 5.2-5.917zM8.1 5.456c-1.42 0-2.338.004-3.014.095-.635.085-.834.222-.945.332a.8.8 0 0 0-.15.216l6.662 5.158a2.2 2.2 0 0 0 2.694 0l6.66-5.158a.8.8 0 0 0-.148-.216c-.111-.11-.31-.247-.945-.332-.676-.09-1.594-.094-3.014-.094z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMail2Outlined;
