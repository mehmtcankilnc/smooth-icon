import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBatteryEmpty = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M13 7c1.87 0 2.804 0 3.5.402A3 3 0 0 1 17.598 8.5c.126.22.213.463.272.752.306.002.587.009.827.041.356.048.731.16 1.04.47s.422.684.47 1.04c.045.334.043.747.043 1.197s.002.863-.043 1.197c-.048.356-.16.731-.47 1.04s-.684.422-1.04.47c-.24.032-.52.038-.827.04-.06.29-.145.533-.272.753l-.104.167a3 3 0 0 1-.994.93l-.134.072c-.5.243-1.135.308-2.129.325L13 17H8l-1.237-.006c-1.085-.019-1.74-.095-2.263-.396a3 3 0 0 1-.994-.931l-.104-.167C3 14.804 3 13.87 3 12c0-1.752 0-2.683.331-3.366l.071-.134a3 3 0 0 1 .931-.994l.167-.104C5.196 7 6.13 7 8 7zm5 5c0 .47 0 .882-.007 1.245.216-.003.376-.008.504-.025a.7.7 0 0 0 .178-.042l.002-.001v-.002l.006-.01a.7.7 0 0 0 .037-.168c.028-.21.03-.505.03-.997s-.002-.786-.03-.997a.7.7 0 0 0-.042-.178l-.001-.002h-.002l-.01-.006a.7.7 0 0 0-.168-.037 5 5 0 0 0-.504-.026C18 11.117 18 11.529 18 12"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBatteryEmpty;
