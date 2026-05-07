import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFlashOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M14.106 3.563c.011.137.006.344-.034.647-.102.774-.381 1.896-.777 3.48l-.473 1.89c-.008.033-.036.14-.047.24a.85.85 0 0 0 .171.613.85.85 0 0 0 .555.314c.1.014.208.013.243.013h2.278c.985 0 1.64.002 2.086.066.205.03.308.066.358.089a1.3 1.3 0 0 1-.171.326c-.25.376-.684.866-1.34 1.602l-4.129 4.622c-1.087 1.218-1.858 2.079-2.441 2.599a3.2 3.2 0 0 1-.516.391 3.2 3.2 0 0 1 .035-.645c.102-.775.382-1.896.778-3.48l.471-1.89c.009-.034.037-.14.047-.24a.86.86 0 0 0-.108-.523l-.062-.09-.072-.082a.86.86 0 0 0-.482-.232c-.1-.015-.208-.013-.244-.013H7.955c-.986 0-1.64-.002-2.087-.067a1.3 1.3 0 0 1-.358-.09c.015-.052.058-.153.172-.325.25-.376.684-.865 1.34-1.6l4.127-4.623c1.088-1.218 1.859-2.08 2.442-2.599.228-.204.397-.325.515-.393Z"
    />
  </Svg>
);
export default SvgFlashOutlined;
