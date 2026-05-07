const path = require("path");
const fs = require("fs");

const indexTemplate = (filePaths) => {
  const tagsPath = path.resolve(process.cwd(), "tags.json");
  let tagsMap = {};
  if (fs.existsSync(tagsPath)) {
    tagsMap = JSON.parse(fs.readFileSync(tagsPath, "utf8"));
  }

  const importEntries = [];
  const exportEntries = [];
  const mapEntries = [];
  const typeEntries = [];
  const metaEntries = [];

  filePaths.forEach(({ path: filePath }) => {
    const basename = path.basename(filePath, path.extname(filePath));
    const kebabName = basename
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .toLowerCase();

    const iconTags = tagsMap[kebabName] || [];

    importEntries.push(`import ${basename} from './${basename}';`);
    exportEntries.push(`export { ${basename} };`);
    mapEntries.push(`  '${kebabName}': ${basename},`);
    typeEntries.push(`'${kebabName}'`);

    metaEntries.push(`  '${kebabName}': ${JSON.stringify(iconTags)},`);
  });

  return `
import * as React from "react";

${importEntries.join("\n")}

${exportEntries.join("\n")}

export type IconName = ${typeEntries.join(" | ")};

export const iconNames: IconName[] = [
  ${typeEntries.join(",\n  ")}
];

export const iconTags: Record<IconName, string[]> = {
${metaEntries.join("\n")}
};

export interface IconProps {
  name: IconName;
  size?: number | string;
  color?: string;
  [key: string]: any;
}

const iconMap: Record<string, React.FC<any>> = {
${mapEntries.join("\n")}
};

const SmoothIcon = React.forwardRef<any, IconProps>(({ name, size = 24, color = "currentColor", ...props }, ref) => {
  const SelectedIcon = iconMap[name];
  if (!SelectedIcon) return null;
  return <SelectedIcon size={size} color={color} {...props} />;
});

SmoothIcon.displayName = "SmoothIcon";

export default SmoothIcon;
`;
};

module.exports = indexTemplate;
