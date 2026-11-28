// Wraps {t(...)} in running text with lk(...) so service names become internal links. Usage: node autolink-codemod.cjs <files...>
const fs = require("fs");
const { parse } = require("@babel/parser");
const traverse = require("@babel/traverse").default;
const SKIP = new Set(["a", "button", "h1", "h2", "h3", "h4", "h5", "h6", "option", "select", "label", "summary", "title", "svg", "text", "Accent", "Tip", "textarea"]);
const TERMS = /conversion rate optimization|search engine advertising|social media advertising|social media management|ai-native advertising|ai advertising|web development|email marketing|video marketing|brand strategy|ugc marketing|brand book/i;
let total = 0;
for (const file of process.argv.slice(2)) {
  const src = fs.readFileSync(file, "utf8");
  if (!src.includes("useTr()")) continue;
  const ast = parse(src, { sourceType: "module", plugins: ["typescript", "jsx"] });
  const edits = [];
  const decls = new Set();
  traverse(ast, {
    JSXExpressionContainer(path) {
      const e = path.node.expression;
      if (e.type !== "CallExpression" || e.callee.type !== "Identifier" || e.callee.name !== "t" || e.arguments.length !== 1) return;
      if (!path.parentPath.isJSXElement() && !path.parentPath.isJSXFragment()) return;
      const a = e.arguments[0];
      if (a.type === "StringLiteral" && (a.value.length < 40 || !TERMS.test(a.value))) return;
      if (a.type === "TemplateLiteral" && !TERMS.test(src.slice(a.start, a.end))) return;
      for (let p = path.parentPath; p; p = p.parentPath) {
        if (p.isJSXElement()) {
          const n = p.node.openingElement.name;
          const name = n.type === "JSXIdentifier" ? n.name : n.type === "JSXMemberExpression" ? n.property.name : "";
          if (SKIP.has(name)) return;
        }
      }
      const b = path.scope.getBinding("t");
      const d = b && b.path.isVariableDeclarator() ? b.path.node : null;
      if (!d || d.id.type !== "ObjectPattern" || !d.init || d.init.type !== "CallExpression" || d.init.callee.name !== "useTr") return;
      decls.add(d);
      edits.push([e.start, "lk("], [e.end, ")"]);
    },
  });
  if (!edits.length) continue;
  for (const d of decls) {
    if (d.id.properties.some((p) => p.key && p.key.name === "lk")) continue;
    edits.push([d.id.properties[d.id.properties.length - 1].end, ", lk"]);
  }
  edits.sort((x, y) => y[0] - x[0]);
  let out = src;
  for (const [pos, txt] of edits) out = out.slice(0, pos) + txt + out.slice(pos);
  fs.writeFileSync(file, out);
  const n = edits.filter((x) => x[1] === "lk(").length;
  total += n;
  console.log(`${file}: ${n}`);
}
console.log("wrapped", total);
