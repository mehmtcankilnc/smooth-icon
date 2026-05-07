import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPizza = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M4.045 9.03c5.765-3.565 8.907-3.908 15.87-.077q.084.046.145.121c.1.122.159.278.121.43a1.1 1.1 0 0 1-.159.36l-7.329 10.714c-.37.54-1.085.56-1.483.073l-.076-.103L4.21 9.652s-.107-.16-.221-.314a.216.216 0 0 1 .057-.309M12.5 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-3-3.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4.5-1a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M12 3c1.865 0 3.753.273 5.319.836 1.437.517 2.74 1.33 3.403 2.545l.13.258.004.01.012.03.028.08c.02.062.045.143.064.241a2.3 2.3 0 0 1 0 .854c-.034.187-.248.264-.412.17C13.877 4.19 10.052 4.2 3.453 8.02c-.165.096-.38.02-.414-.167l-.012-.075A2.3 2.3 0 0 1 3.041 7q.03-.148.062-.241l.031-.086.001-.002.01-.022.004-.01c.615-1.354 2-2.252 3.532-2.803C8.247 3.273 10.135 3 12 3"
    />
  </Svg>
);
export default SvgPizza;
