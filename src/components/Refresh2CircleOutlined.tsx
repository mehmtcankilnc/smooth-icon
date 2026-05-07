import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgRefresh2CircleOutlined = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M12.57 4.512a.75.75 0 0 0-1.058-.081l-1.21 1.038c-.246.211-.492.42-.665.615-.185.208-.387.508-.387.916l.009.147c.04.334.216.587.378.769.173.196.418.404.665.615l1.21 1.038a.75.75 0 0 0 .976-1.138l-.793-.681H12A4.25 4.25 0 1 1 7.75 12a.75.75 0 0 0-1.5 0A5.75 5.75 0 1 0 12 6.25h-.305l.793-.68a.75.75 0 0 0 .081-1.058"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m0 1.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17"
      clipRule="evenodd"
    />
    <path
      fill={props.color}
      d="M12.57 4.512a.75.75 0 0 0-1.058-.081l-1.21 1.038c-.246.211-.492.42-.665.615-.185.208-.387.508-.387.916l.009.147c.04.334.216.587.378.769.173.196.418.404.665.615l1.21 1.038a.75.75 0 0 0 .976-1.138l-.793-.681H12A4.25 4.25 0 1 1 7.75 12a.75.75 0 0 0-1.5 0A5.75 5.75 0 1 0 12 6.25h-.305l.793-.68a.75.75 0 0 0 .081-1.058"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m0 1.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgRefresh2CircleOutlined;
