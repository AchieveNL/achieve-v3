import json, pathlib
def edit(path, pairs):
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    for old, new in pairs:
        assert s.count(old) == 1, (path, old[:60]); s = s.replace(old, new)
    p.write_text(s, encoding="utf-8")
edit("src/app/[locale]/layout.tsx", [
('import { locales, isLocale } from "@/i18n/config";', 'import { locales, isLocale } from "@/i18n/config";\nimport { consentHeadScript } from "@/lib/consent";'),
('      <body>', '      <head>\n        {/* Consent Mode defaults; Google Tag Manager only loads after cookies are accepted. */}\n        <script dangerouslySetInnerHTML={{ __html: consentHeadScript }} />\n      </head>\n      <body>'),
])
for shell in ["src/components/layout/PageShell.tsx", "src/components/layout/SimpleShell.tsx"]:
    edit(shell, [('import { SvgDefs } from "./SvgDefs";', 'import { SvgDefs } from "./SvgDefs";\nimport { CookieBanner } from "./CookieBanner";'),
                 ("      <PageLoader />", "      <PageLoader />\n      <CookieBanner />")])
edit("src/components/layout/Footer.tsx", [
('import { NewsletterSignup } from "./NewsletterSignup";', 'import { NewsletterSignup } from "./NewsletterSignup";\nimport { CookieSettingsLink } from "./CookieBanner";'),
('''                      {t("Privacy Policy")}
                    </a>
                  </li>
''', '''                      {t("Privacy Policy")}
                    </a>
                  </li>
                  <li>
                    <CookieSettingsLink className="foot-cookie" />
                  </li>
'''),
])
css = pathlib.Path("src/styles/achieve.css"); s = css.read_text(encoding="utf-8")
assert ".ck-banner" not in s
s += pathlib.Path(".oneoff/cookies.css").read_text(encoding="utf-8")
css.write_text(s, encoding="utf-8")
T = json.loads(pathlib.Path(".oneoff/cookies.json").read_text(encoding="utf-8"))
for loc in ["en", "de", "fr", "es", "pl", "tr", "ar"]:
    f = pathlib.Path(f"src/i18n/dict/{loc}/Main.json"); d = json.loads(f.read_text(encoding="utf-8"))
    for k, v in T.items():
        assert k not in d["D"], (loc, k); d["D"][k] = v[loc]
    f.write_text(json.dumps(d, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
for x in ["cookies.css", "cookies.json"]:
    pathlib.Path(".oneoff/" + x).unlink()
print("ok")
