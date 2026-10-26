// Import requirements
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { input, select } from "@inquirer/prompts";

// Get script's location
const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function main() {
  // Name prompt
  const fileName = await input({
    message: "Name:",
  });

  // Location prompt
  const location = await input({
    message: "Location: src/",
  });

  // Find project root & set folder destination
  const projectRoot = path.join(__dirname, "..");
  const folderPath = path.join(projectRoot, "src", location, fileName);

  // Create folder at path destination, wait until folder is created
  fs.mkdirSync(folderPath);

  // Set path comment
  const pathComment = `src/${location}/${fileName}/${fileName}`;

  // Set unique classname
  const randomId = crypto.randomUUID().split("-")[0];
  const classname = `elmt_${fileName}_${randomId}`;

  // Set JSX content
  const jsxContent = `// ${pathComment}.jsx

import "./${fileName}.css";

export function ${fileName}() {
    return (
        <div className="${classname}">
        ${fileName}
        </div>
    );
}
`;

  // Set CSS content
  const cssContent = `/* ${pathComment}.css */

.${classname} {
width: 100%;
flex: 1;

@container style(--layout: desktop) {
}
}
`;

  // Create JSX and CSS files inside the new folder
  fs.writeFileSync(path.join(folderPath, `${fileName}.jsx`), jsxContent);
  fs.writeFileSync(path.join(folderPath, `${fileName}.css`), cssContent);

  // Print success message
  console.log(`\nCreated ${location}/${fileName}/`);
}

main();
