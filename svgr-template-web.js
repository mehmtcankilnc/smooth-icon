const template = (variables, { tpl }) => {
  return tpl`
${variables.imports}

export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

const ${variables.componentName} = ({ size = 24, ...props }: WebIconProps) => (
  ${variables.jsx}
);

export default ${variables.componentName};
`;
};

module.exports = template;
