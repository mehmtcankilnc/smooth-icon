import * as React from "react";
import Svg, { G, Path, Defs, ClipPath } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgColorPickerOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <G clipPath="url(#a)">
      <Path
        fill={props.color}
        fillRule="evenodd"
        d="M11.199 2.953c1.595-1.608 4.342-.608 4.531 1.65.073.875.575 1.659 1.34 2.09l2.476 1.399a2.166 2.166 0 0 1 .97 2.627l-.086.203a2.17 2.17 0 0 1-2.478 1.156l-.211-.065-2.9-1.056-2.099 5.77c-.137.375-.227.63-.355.87l-.003.005-.02.035-.002.005c-.131.24-.293.455-.531.774l-1.71 2.293a2.767 2.767 0 0 1-4.98-1.812l.165-2.855c.023-.398.038-.668.09-.935l.002-.006.008-.04v-.004c.058-.267.152-.52.288-.895l2.1-5.77-2.899-1.055a2.166 2.166 0 0 1-1.36-2.564l.066-.21a2.166 2.166 0 0 1 2.237-1.417l.194.027 2.796.52c.81.152 1.64-.083 2.252-.627zM9.204 8.905l-2.1 5.77c-.15.412-.2.553-.23.694l-.006.03-.033.255c-.01.11-.018.256-.03.475l-.166 2.855a1.267 1.267 0 0 0 2.28.83l1.708-2.294c.262-.351.35-.473.42-.6l.015-.026c.068-.128.12-.268.27-.68l2.1-5.77zm5.031-4.178c-.082-.982-1.277-1.417-1.971-.718a4.16 4.16 0 0 1-3.711 1.16l-2.795-.521a.666.666 0 0 0-.35 1.28l12.846 4.675a.666.666 0 0 0 .555-1.205L16.333 8a4.16 4.16 0 0 1-2.098-3.273"
        clipRule="evenodd"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M0 0h24v24H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgColorPickerOutlined;
