import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgCloseCircle = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-5.042 4.958a.75.75 0 0 0 0-1.06l-3.945-3.946 3.945-3.945a.75.75 0 0 0-1.06-1.06l-3.946 3.944-3.945-3.946a.751.751 0 0 0-1.062 1.06l3.947 3.947-3.947 3.946a.75.75 0 0 0 1.062 1.06l3.945-3.945 3.946 3.945a.75.75 0 0 0 1.06 0"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgCloseCircle;
