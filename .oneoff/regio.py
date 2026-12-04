import pathlib
def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60]); s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")
p = "src/components/pages/MarketingbureauRotterdamContent.tsx"
s = pathlib.Path(p).read_text(encoding="utf-8")
i = s.index("/** Work for clients in and around Rotterdam. */"); j = s.index("];\n", i) + 3
s = s[:i] + '''/** Work for clients in and around Rotterdam (images are 800px versions). */
const cases: { page: PageId; img: string; place: string; name: string; text: string }[] = [
  { page: "CaseBuru", img: "/media/projects/buru-construction-01-800.webp", place: "Rotterdam", name: "Buru Construction", text: "Een nieuw merk met een eigen stier als mascotte, en een website die erbij past." },
  { page: "CaseCherries", img: "/media/projects/cherries-01-800.webp", place: "Rotterdam", name: "Cherries", text: "Een speelse Shopify-webshop voor trendy telefoonaccessoires." },
  { page: "CaseSharkys", img: "/media/cases/sharkys-laptop-800.webp", place: "Capelle aan den IJssel", name: "Sharkys", text: "Een nieuwe website waarop bezoekers in één klik een try-out van 3 dagen claimen." },
  { page: "CaseGreenTeam", img: "/media/projects/greenteam-01-800.webp", place: "Capelle aan den IJssel", name: "GreenTeam", text: "Een website met een prijscalculator die direct een eerlijke prijsindicatie geeft." },
  { page: "CaseMinimasters", img: "/media/projects/minimasters-playground-22-800.webp", place: "Waddinxveen", name: "Minimasters Playground", text: "Een website en raamstickering, van idee tot oplevering." },
  { page: "CaseGromotion", img: "/media/projects/gromotion-01-800.webp", place: "Hendrik-Ido-Ambacht", name: "Gromotion", text: "Een nieuw logo en een frisse website voor een fysiotherapiepraktijk." },
];
''' + s[j:]
pathlib.Path(p).write_text(s, encoding="utf-8")
edit(p, [('<div className="mr-grid mr-grid-2">\n            {cases.map', '<div className="mr-grid">\n            {cases.map'),
         ('<img src={`/media/projects/${c.img}-800.webp`} alt=""', '<img src={c.img} alt=""')])
edit("src/styles/pages/marketingbureauRotterdam.css", [(".mr-grid-2{grid-template-columns:repeat(2,minmax(0,1fr))}\n", ""), (".mr-case img{display:block;width:100%;height:300px;", ".mr-case img{display:block;width:100%;height:220px;")])
print("ok")
