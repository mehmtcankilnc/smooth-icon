import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgBan = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M19.204 5.861a.48.48 0 0 1 .72.038A9.96 9.96 0 0 1 22 12c0 5.523-4.477 10-10 10-2.334 0-4.481-.8-6.183-2.14a.395.395 0 0 1-.029-.583l.756-.761L18.516 6.544zM12 2c2.296 0 4.412.774 6.1 2.075a.48.48 0 0 1 .038.72l-.683.688L5.483 17.455l-.688.683a.48.48 0 0 1-.72-.038A9.96 9.96 0 0 1 2 12C2 6.477 6.477 2 12 2"
    />
  </svg>
);
export default SvgBan;
