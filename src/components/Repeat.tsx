import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgRepeat = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M18.75 13a.75.75 0 0 1 .75.75A3.25 3.25 0 0 1 16.25 17H7.445l.793.68a.75.75 0 0 1-.976 1.14l-1.21-1.039c-.246-.211-.492-.42-.665-.615-.185-.208-.387-.508-.387-.916l.009-.148c.04-.333.216-.586.378-.768.173-.196.419-.404.665-.615l1.21-1.038a.75.75 0 0 1 .976 1.138l-.793.681h8.805A1.75 1.75 0 0 0 18 13.75a.75.75 0 0 1 .75-.75M16.18 5.262a.75.75 0 0 1 1.058-.081l1.21 1.038c.247.211.491.42.665.615.185.208.387.508.387.916l-.009.147c-.04.334-.216.587-.378.769-.174.196-.418.404-.665.615l-1.21 1.038a.75.75 0 0 1-.976-1.138l.793-.681H8.25a1.75 1.75 0 0 0-1.75 1.75.75.75 0 0 1-1.5 0A3.25 3.25 0 0 1 8.25 7h8.805l-.793-.68a.75.75 0 0 1-.081-1.058"
    />
  </svg>
);
export default SvgRepeat;
