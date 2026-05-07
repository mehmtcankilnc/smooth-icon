import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPhoneLandscape = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M5 10.75a.75.75 0 0 1 1.5 0v2.5a.75.75 0 0 1-1.5 0z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M3.009 9.253c.027-1.088.138-1.728.577-2.167C4.172 6.5 5.114 6.5 7 6.5h10c1.886 0 2.828 0 3.414.586.44.44.55 1.08.577 2.167L21 10.5v3c0 1.768 0 2.707-.482 3.3l-.104.114c-.44.44-1.08.55-2.167.577L17 17.5H7c-1.886 0-2.828 0-3.414-.586S3 15.386 3 13.5v-3zM4.5 13.5c0 .985.003 1.574.06 1.995.026.193.057.29.075.333l.009.02q0 .005.002.005l.005.003.02.01c.044.017.141.049.334.074.421.057 1.01.06 1.995.06h10c.985 0 1.574-.003 1.995-.06a1.4 1.4 0 0 0 .333-.075l.02-.009.006-.002.002-.005.01-.02c.017-.044.049-.141.074-.334.057-.421.06-1.01.06-1.995v-3c0-.985-.003-1.574-.06-1.995a1.4 1.4 0 0 0-.075-.333q-.005-.015-.009-.02 0-.005-.003-.006l-.004-.002-.02-.01a1.4 1.4 0 0 0-.334-.074C18.574 8.003 17.985 8 17 8H7c-.985 0-1.574.003-1.995.06-.193.026-.29.057-.333.075l-.02.009-.006.002-.002.005-.01.02c-.017.044-.048.141-.074.334-.057.421-.06 1.01-.06 1.995z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgPhoneLandscape;
