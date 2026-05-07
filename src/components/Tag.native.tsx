import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgTag = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M13.013 8.312a1.5 1.5 0 1 1 2.598 1.5 1.5 1.5 0 0 1-2.598-1.5"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M14.918 1.684c.718.06 1.417.463 2.73 1.222l.327.188.927.542c.74.446 1.195.779 1.497 1.213l.079.121c.3.497.392 1.076.446 2.017l.046 1.072.06 1.52c.029.753.046 1.176-.019 1.547l-.034.156c-.102.412-.317.785-.747 1.53l-3.355 5.813c-1.326 2.296-2.03 3.516-3.102 3.924l-.22.07c-1.2.322-2.426-.384-4.875-1.798l-1.732-1c-2.45-1.414-3.674-2.122-3.995-3.322s.385-2.425 1.8-4.874l3.355-5.813c.43-.745.645-1.118.951-1.412s.687-.495 1.448-.897l1.347-.709.951-.496c.842-.423 1.39-.633 1.97-.622zm.894 4.78a3 3 0 1 0-3 5.196 3 3 0 0 0 3-5.196"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgTag;
