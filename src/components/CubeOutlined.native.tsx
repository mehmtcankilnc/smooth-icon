import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCubeOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12.459 2.15a.785.785 0 0 0-.899-.017l-7.605 5.14-.086.066a.75.75 0 0 0-.369.64v7.515c0 .576.29 1.117.776 1.446l7.283 4.926.021.012.015.01a1 1 0 0 0 .118.058q.03.01.06.018.04.013.08.022.037.006.076.008.035.004.071.006.036-.002.072-.006.039-.002.076-.008.04-.009.08-.022.03-.008.06-.018a1 1 0 0 0 .117-.058l.016-.01.02-.012 7.283-4.926c.486-.329.776-.87.776-1.446V7.979a.75.75 0 0 0-.384-.648l-.07-.054zm6.496 13.344a.25.25 0 0 1-.111.206l-6.071 4.106v-6.21l6.182-4.177zm-7.728-1.902v6.214L5.157 15.7a.25.25 0 0 1-.112-.206v-6.08zm7.144-5.613-6.368 4.304-6.374-4.308 6.369-4.305z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCubeOutlined;
