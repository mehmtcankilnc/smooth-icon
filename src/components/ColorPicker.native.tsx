import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgColorPicker = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M11.199 2.953c1.595-1.608 4.342-.608 4.53 1.65a2.66 2.66 0 0 0 1.34 2.09l2.477 1.399a2.17 2.17 0 0 1 .97 2.627l-.086.203a2.17 2.17 0 0 1-2.478 1.156l-.211-.065-2.899-1.056-2.1 5.77c-.137.375-.228.63-.356.87l-.002.005-.02.035-.002.006c-.131.238-.293.454-.531.773l-1.71 2.293a2.768 2.768 0 0 1-4.979-1.812l.164-2.855c.023-.398.038-.667.09-.935l.002-.005.008-.04v-.005c.058-.267.151-.52.288-.896l2.1-5.768-2.899-1.056a2.166 2.166 0 0 1-1.36-2.563l.066-.211a2.17 2.17 0 0 1 2.236-1.417l.196.027 2.795.52c.81.151 1.64-.084 2.252-.628zM7.104 14.675c-.15.412-.2.553-.23.694l-.006.03-.034.254c-.009.11-.017.257-.03.476l-.165 2.854a1.267 1.267 0 0 0 2.28.83l1.708-2.292c.262-.352.35-.473.42-.6l.015-.027c.068-.128.12-.268.27-.68l2.1-5.77-4.228-1.539z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgColorPicker;
