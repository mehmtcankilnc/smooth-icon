import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgFemale = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M12 2a7 7 0 0 1 .75 13.959v2.291H14a.75.75 0 0 1 0 1.5h-1.25v1.5a.75.75 0 0 1-1.5 0v-1.5H10a.75.75 0 0 1 0-1.5h1.25v-2.291A7 7 0 0 1 12 2"
    />
  </svg>
);
export default SvgFemale;
