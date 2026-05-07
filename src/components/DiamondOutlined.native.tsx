import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgDiamondOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.351 3.004c.569.01.958.047 1.29.173l.193.087c.378.198.67.524 1.088 1.088L19.39 5l.12.171C20.49 6.54 20.979 7.223 21 8.018s-.431 1.506-1.335 2.928l-3.697 5.819C14.173 19.588 13.276 21 12 21s-2.173-1.412-3.967-4.235l-3.697-5.819-.594-.945c-.507-.838-.757-1.387-.741-1.983l.009-.148c.075-.735.562-1.416 1.478-2.699l.121-.17.47-.65c.418-.563.71-.89 1.087-1.087l.193-.087c.332-.126.722-.163 1.29-.173L8.424 3h7.152zM12 16.772l1.307-7.832h-2.613zM5.219 8.94c.153.254.35.564.605.966l3.697 5.819q.362.57.66 1.035L8.879 8.94zm8.597 7.82q.3-.464.663-1.035l3.698-5.82c.254-.4.45-.711.602-.965h-3.658zM6.04 6.126l-.121.17c-.218.305-.395.556-.542.768h2.08L6.266 5.812zm5.436.938h1.048L12 6.378zm5.066 0h2.081a68 68 0 0 0-.542-.768l-.121-.17q-.125-.172-.227-.312zm-8.64-2.186 1.64 1.72 1.313-1.722H8.424zm6.557 1.72 1.637-1.72-.52-.002h-2.43z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgDiamondOutlined;
