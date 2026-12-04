import pathlib
def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60]); s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")
edit("src/styles/pages/marketingbureauRotterdam.css", [
(".mr-link:hover{border-color:#FAE84E}", """.mr-link svg{transition:transform .2s ease}
.mr-hero a.mr-link:hover,.mr-hero a.mr-link:focus-visible{color:#FAE84E;border-color:#FAE84E}
.mr-hero a.mr-link:hover svg{transform:translateX(4px)}"""),
(".mr-more{margin-top:auto;padding-top:8px;font-weight:600;color:#0F8AE5}", ".mr-more{margin-top:auto;padding-top:8px;font-weight:600;color:#0F8AE5}\na.mr-case:hover{color:inherit}\n.mr-case:hover .mr-more{text-decoration:underline}"),
(".mr-faq a{color:#8639FA;font-weight:600}", ".mr-faq a{color:#8639FA;font-weight:600;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;text-decoration-color:transparent;transition:color .2s ease,text-decoration-color .2s ease}\n.mr-faq a:hover,.mr-faq a:focus-visible{color:#0F8AE5;text-decoration-color:currentColor}"),
("@media (prefers-reduced-motion:reduce){.mr-case,.mr-ic{transition:none}", "@media (prefers-reduced-motion:reduce){.mr-case,.mr-ic,.mr-link svg,.mr-faq a{transition:none}.mr-hero a.mr-link:hover svg{transform:none}"),
])
edit("src/styles/pages/marketingtermen.css", [
(".mt-empty a{color:#8639FA;font-weight:600}", ".mt-empty a{color:#8639FA;font-weight:600;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px;text-decoration-color:transparent;transition:color .2s ease,text-decoration-color .2s ease}\n.mt-empty a:hover,.mt-empty a:focus-visible{color:#0F8AE5;text-decoration-color:currentColor}"),
])
print("ok")
