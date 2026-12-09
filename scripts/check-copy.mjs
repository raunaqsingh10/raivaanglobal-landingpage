import { readFileSync } from "node:fs";
import ts from "typescript";

// Compare independent sources: the approved brief and the actual content object.
const brief = readFileSync(new URL("../BRIEF.md", import.meta.url), "utf8");
const source = readFileSync(new URL("../src/content.ts", import.meta.url), "utf8");
const normalize = (text) => text.replace(/\s+/g, " ").trim();
const approved = brief
  .split("## Homepage copy — preserve verbatim")[1]
  ?.split("## Before publication")[0]
  .replace(/^###.*\r?\n/gm, "")
  .split(/\n\s*\n/)
  .map((text) => text.trim())
  .filter((text) => text && !text.startsWith("#") && !text.startsWith("The following"))
  .map((text) => normalize(text.replace(/^Footer:\s*/, "").replace(/\*/g, "")));

const file = ts.createSourceFile("content.ts", source, ts.ScriptTarget.Latest, true);
let content;
function findCopy(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(file) === "copy") {
    content = node.initializer;
  }
  ts.forEachChild(node, findCopy);
}
findCopy(file);

const actual = [];
function collect(node) {
  if (ts.isAsExpression(node)) return collect(node.expression);
  if (ts.isStringLiteral(node)) return actual.push(normalize(node.text));
  if (ts.isObjectLiteralExpression(node)) {
    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) throw new Error("Unexpected copy property");
      collect(property.initializer);
    }
    return;
  }
  if (ts.isArrayLiteralExpression(node)) {
    for (const element of node.elements) collect(element);
    return;
  }
  throw new Error("Approved copy must use literal strings");
}
if (!content) throw new Error("Missing copy export");
collect(content);

if (approved?.length !== 26 || actual.length !== approved.length) {
  throw new Error(`Expected 26 approved passages; brief=${approved?.length}, content=${actual.length}`);
}
const mismatches = approved.flatMap((text, index) =>
  text === actual[index] ? [] : [`Passage ${index + 1}:\nExpected: ${text}\nActual: ${actual[index]}`],
);
if (mismatches.length) throw new Error(mismatches.join("\n\n"));
console.log(`Approved copy verified: ${actual.length}/${approved.length} passages match BRIEF.md.`);
