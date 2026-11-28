const fs=require("fs");const {parse}=require("@babel/parser");const traverse=require("@babel/traverse").default;
const keys=new Set();
for(const f of process.argv.slice(2)){const s=fs.readFileSync(f,"utf8");const ast=parse(s,{sourceType:"module",plugins:["typescript","jsx"]});
traverse(ast,{CallExpression(p){const c=p.node.callee;if(c.type==="Identifier"&&["t","ta"].includes(c.name)){const a=p.node.arguments[0];if(a&&a.type==="StringLiteral")keys.add(a.value.trim());}},
ArrayExpression(p){for(const e of p.node.elements){if(e&&e.type==="StringLiteral"&&/[a-zA-Z]{3}.* /.test(e.value))keys.add(e.value.trim())}},
ObjectProperty(p){const v=p.node.value;const k=p.node.key.name||p.node.key.value;if(v.type==="StringLiteral"&&["name","sub","price","pm","who","desc","q","a","label","title","text"].includes(k))keys.add(v.value.trim())}});}
console.log(JSON.stringify([...keys].filter(Boolean)));
