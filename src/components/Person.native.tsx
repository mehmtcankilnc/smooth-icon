import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPerson = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14.688 12c1.202 0 1.804 0 2.304.184a3 3 0 0 1 1.576 1.335c.263.463.362 1.056.56 2.24.266 1.6.399 2.4.223 3.038l-.048.157a3 3 0 0 1-1.583 1.768c-.6.278-1.411.278-3.032.278H9.313l-1.074-.004c-.861-.012-1.411-.058-1.843-.226l-.115-.048a3 3 0 0 1-1.583-1.768l-.048-.157c-.176-.638-.043-1.438.223-3.037.173-1.037.271-1.62.47-2.06l.09-.181c.307-.54.773-.971 1.331-1.234l.245-.101c.375-.138.807-.172 1.507-.181L9.313 12zM12 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8"
    />
  </Svg>
);
export default SvgPerson;
