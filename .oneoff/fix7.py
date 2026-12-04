import pathlib
p = pathlib.Path("src/components/pages/OverOnsContent.tsx"); s = p.read_text(encoding="utf-8")
old = '<NewsletterCard source="Over ons" style={{ background: "#F2F8FE", padding: "0 40px 112px", marginTop: "-56px" }} />'
assert s.count(old) == 1
p.write_text(s.replace(old, '<NewsletterCard source="Over ons" style={{ background: "#F2F8FE", padding: "0 40px 112px" }} />'), encoding="utf-8")
c = pathlib.Path("src/styles/achieve.css"); cs = c.read_text(encoding="utf-8")
cs = cs.rstrip("\n") + "\n/* Card title stays white on pages that style their own h2 (guides), and sits closer to the team on Over ons */\n.foot-news .foot-news-title{color:#FFFFFF !important;font-size:24px !important;line-height:1.25 !important;letter-spacing:0 !important;margin:0 0 4px !important}\n@media (min-width:901px){#team + .news-card-wrap{margin-top:-56px}}\n"
c.write_text(cs, encoding="utf-8")
print("ok")
