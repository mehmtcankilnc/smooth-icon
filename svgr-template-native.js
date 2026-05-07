const template = (variables, { tpl }) => {
  return tpl`
${variables.imports} 

export interface NativeIconProps extends SvgProps {
  size?: number | string;
}

const ${variables.componentName} = ({ size = 24, ...props }: NativeIconProps) => (
  ${variables.jsx}
);

export default ${variables.componentName};
`;
};

module.exports = template;
