import fitz, os
for name in ["cke_wymagania_wos.pdf", "cke_informator_wos.pdf", "dziennik_ustaw_2024_1019.pdf"]:
    doc = fitz.open(os.path.join("research", name))
    out = []
    for i, page in enumerate(doc):
        out.append(f"\n===== PAGE {i+1} =====\n" + page.get_text())
    txt = "".join(out)
    open(os.path.join("research", name.replace(".pdf", ".txt")), "w", encoding="utf-8").write(txt)
    print(name, len(doc), len(txt))
