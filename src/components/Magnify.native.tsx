import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMagnify = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M16.03 15.97a.75.75 0 0 1 1.06 0l4.598 4.595a.751.751 0 0 1-1.061 1.062L16.03 17.03a.75.75 0 0 1 0-1.06"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16M8.428 4.733l-.076.02a5.5 5.5 0 0 0-2.026 1.153l-.244.234A5.5 5.5 0 0 0 4.834 8.11l-.105.319c-.122.407.173.802.593.866s.806-.23.95-.631a4 4 0 0 1 .907-1.444l.156-.15a4 4 0 0 1 1.274-.779c.398-.15.686-.539.617-.958l-.017-.077c-.096-.352-.428-.59-.781-.524"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMagnify;
