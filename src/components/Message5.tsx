import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgMessage5 = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M7.793 4.044a9 9 0 0 1 5.836-.896l.395.083a9 9 0 0 1 5 3.142l.245.32A9 9 0 0 1 7.417 19.745l-3.393-.376a1.75 1.75 0 0 1-1.514-2.12l.718-3.235-.012-.055a9 9 0 0 1 4.577-9.915M8 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgMessage5;
