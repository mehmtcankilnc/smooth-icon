import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBulbOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12.25 21.25a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5zM13.25 19.25a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5zM7.642 3.773c2.599-2.364 6.119-2.364 8.717 0 1.569 1.428 2.367 3.596 2.39 5.687.024 2.09-.729 4.238-2.436 5.558a5 5 0 0 1-.487.326c-.553.33-.931.798-1.04 1.315a1.7 1.7 0 0 0-.035.341v.75a.75.75 0 0 1-1.5 0V17q0-.329.067-.65c.217-1.034.932-1.814 1.741-2.295q.201-.12.336-.223c1.24-.959 1.875-2.6 1.855-4.356s-.696-3.497-1.9-4.594c-2.027-1.843-4.672-1.843-6.698 0C7.446 5.98 6.77 7.72 6.75 9.476s.616 3.397 1.856 4.356q.135.103.336.223c.808.481 1.524 1.261 1.741 2.294q.068.323.068.651v.75a.75.75 0 0 1-1.5 0V17q0-.173-.036-.341c-.108-.517-.488-.986-1.04-1.315a5 5 0 0 1-.487-.326c-1.708-1.32-2.46-3.468-2.437-5.558.024-2.092.822-4.26 2.391-5.687"
    />
    <Path
      fill={props.color}
      d="M14 12.5a.75.75 0 0 1 0 1.5h-1.25v3.75a.75.75 0 0 1-1.5 0V14H10a.75.75 0 0 1 0-1.5z"
    />
  </Svg>
);
export default SvgBulbOutlined;
