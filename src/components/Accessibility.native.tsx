import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgAccessibility = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M5.772 6.837C4.58 6.684 3.5 7.595 3.5 8.797c0 .737.412 1.424 1.097 1.695 1.48.586 2.864.812 4.663.985l.045.01a.2.2 0 0 1 .129.245l-.3 1.046-1.997 6.995-.047.208a1.748 1.748 0 0 0 3.296 1.042l.054-.122 1.375-3.437a.2.2 0 0 1 .37 0L13.56 20.9a1.75 1.75 0 0 0 1.49 1.094l.134.005a1.747 1.747 0 0 0 1.68-2.227l-2.29-8.014a.203.203 0 0 1 .196-.257c1.583-.005 2.826-.27 4.095-.765l.547-.225c.676-.294 1.088-.978 1.088-1.715 0-1.202-1.08-2.113-2.273-1.96l-.8.097c-3.974.452-7.635.42-11.655-.097"
    />
    <Path fill={props.color} d="M12 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5" />
  </Svg>
);
export default SvgAccessibility;
