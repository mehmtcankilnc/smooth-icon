import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgNavigateCircleOutlined = ({
  size = 24,
  ...props
}: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M13.534 7.855c1.86-.744 2.79-1.116 3.259-.648s.096 1.399-.648 3.259l-1.5 3.749-.46 1.137c-.41.979-.69 1.492-1.028 1.6l-.097.026a1 1 0 0 1-.592-.054l-.092-.044c-.312-.168-.494-.723-.719-1.76l-.246-1.202c-.087-.435-.13-.653-.246-.822a1 1 0 0 0-.26-.261c-.128-.087-.282-.133-.534-.187l-.289-.06c-1.712-.341-2.62-.524-2.912-.889l-.05-.075a1 1 0 0 1-.072-.781c.144-.45 1.008-.797 2.737-1.489zm.557 1.393-3.748 1.5q-.325.13-.596.24.286.06.63.13c.264.053.75.127 1.19.367l.186.114.184.138q.179.148.326.325l.138.185.114.186c.24.44.314.926.367 1.19q.07.344.129.629.11-.27.242-.595l1.499-3.748c.174-.435.314-.792.426-1.088-.296.112-.652.253-1.087.427"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgNavigateCircleOutlined;
