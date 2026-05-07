import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMicrophoneOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M17.75 11a.75.75 0 0 1 .75.75 5.75 5.75 0 0 1-5.75 5.75h-.25v1.75H17a.75.75 0 0 1 0 1.5H6.5a.75.75 0 0 1 0-1.5H11V17.5h-.25A5.75 5.75 0 0 1 5 11.75a.75.75 0 0 1 1.5 0A4.25 4.25 0 0 0 10.75 16h2A4.25 4.25 0 0 0 17 11.75a.75.75 0 0 1 .75-.75M12.5 9a.75.75 0 0 1 0 1.5H11A.75.75 0 0 1 11 9zM12.5 6.5a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M11.75 2.5c.93 0 1.395 0 1.776.103a3 3 0 0 1 2.122 2.12c.102.382.102.847.102 1.777v4c0 .93 0 1.395-.102 1.776a3 3 0 0 1-2.122 2.122c-.381.102-.846.102-1.776.102-.814 0-1.272 0-1.629-.068l-.147-.034a3 3 0 0 1-2.064-1.93l-.057-.192c-.077-.286-.096-.619-.101-1.16L7.75 10.5v-4c0-.814 0-1.272.068-1.629l.035-.147a3 3 0 0 1 1.93-2.064l.19-.057c.382-.103.847-.103 1.777-.103m0 1.5c-1.027 0-1.246.013-1.389.05a1.5 1.5 0 0 0-1.06 1.061c-.038.143-.051.362-.051 1.389v4c0 1.027.013 1.246.05 1.389a1.5 1.5 0 0 0 1.061 1.06c.143.038.362.051 1.389.051s1.246-.013 1.389-.05a1.5 1.5 0 0 0 1.06-1.061c.038-.143.051-.362.051-1.389v-4c0-1.027-.013-1.246-.05-1.389a1.5 1.5 0 0 0-1.061-1.06C12.996 4.013 12.777 4 11.75 4"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMicrophoneOutlined;
