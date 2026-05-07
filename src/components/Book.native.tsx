import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBook = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M3.525 4.46c.988-.766 2.458-.47 5.4.124a45 45 0 0 0 1.563.29c.431.071.647.106.766.246s.119.352.119.774v12.932c0 .532 0 .797-.193.948s-.434.09-.917-.033c-.815-.205-1.688-.507-2.551-.804-1.959-.676-3.863-1.332-4.896-.807-1.036.527-.903-4.3-.59-8.61.207-2.864.312-4.296 1.3-5.06M15.074 4.584c2.942-.593 4.413-.89 5.4-.125s1.092 2.197 1.3 5.062c.313 4.308.446 9.136-.59 8.61-1.033-.526-2.938.13-4.896.806-.81.279-1.63.562-2.4.765-.493.13-.74.195-.934.045s-.195-.42-.195-.962V5.868c0-.418 0-.627.118-.767s.331-.176.756-.247c.442-.075.93-.167 1.441-.27"
    />
  </Svg>
);
export default SvgBook;
