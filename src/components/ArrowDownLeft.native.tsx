import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowDownLeft = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12.363 19.332a.75.75 0 1 0 .121-1.495l-.06.748zM9.272 18.33l-.06.748zm-3.664-3.663-.747.06zm.492-3.213a.75.75 0 0 0-1.495.121l.748-.06zm11.98-4.535a.75.75 0 0 0-1.06-1.061l.53.53zM6.414 16.464a.75.75 0 1 0 1.061 1.06l-.53-.53zm6.01 2.12.061-.747-3.151-.255-.061.747-.06.748 3.151.255zm-6.815-3.918.748-.06-.256-3.153-.747.06-.748.061.256 3.152zm3.664 3.663.06-.747c-.828-.067-1.38-.114-1.793-.2-.392-.081-.566-.182-.684-.3l-.53.53-.53.531c.402.402.892.594 1.439.708.526.11 1.187.162 1.977.226zm-3.664-3.663-.747.06c.064.79.116 1.452.226 1.978.113.546.305 1.037.708 1.439l.53-.53.53-.53c-.117-.118-.218-.292-.3-.685-.086-.413-.132-.965-.2-1.793zM17.55 6.387l-.53-.53L6.413 16.464l.53.53.531.53L18.081 6.918z"
    />
  </Svg>
);
export default SvgArrowDownLeft;
