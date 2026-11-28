set -e
python3 .oneoff/apply.py
python3 .oneoff/apply2.py
node .oneoff/autolink-codemod.cjs $(find src/components -name "*.tsx" ! -path "*/layout/Header.tsx" ! -path "*/layout/ServicesMenu.tsx" ! -path "*/layout/Footer.tsx")
node .oneoff/tkeys.cjs src/components/services/DienstCROContent.tsx src/components/services/CROPricing.tsx > /tmp/crokeys.json
python3 .oneoff/i18n_cro.py /tmp/crokeys.json
