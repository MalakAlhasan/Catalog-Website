"""Step 1 - DATA COLLECTION + CLEANING.
Input : medicines.xlsx (collected from public drug leaflets) + arabic.json (Arabic translation)
Output: medicines_clean.json + cleaning_report.json
Run   : python clean.py
"""
import json, pathlib
import pandas as pd

HERE = pathlib.Path(__file__).parent
df = pd.read_excel(HERE / "medicines.xlsx")
report = {"rows_before": len(df), "columns": len(df.columns),
          "missing_before": {c: int(n) for c, n in df.isna().sum().items() if n}}

# 1) trim spaces and turn NaN into empty text
for c in df.columns:
    df[c] = df[c].fillna("").astype(str).str.strip()
# 2) a dash means "no alternatives"
df["Alternatives"] = df["Alternatives"].replace({"—": "", "-": ""})
# 3) remove duplicates and rows without the required fields
df = df.drop_duplicates(subset=["Name (English)"])
required = ["Name (Arabic)", "Name (English)", "Active ingredient", "Category", "Uses", "Adult dose", "Side effects"]
df = df[(df[required] != "").all(axis=1)].reset_index(drop=True)
report["rows_after"] = len(df)
report["empty_columns"] = [c for c in df.columns if (df[c] == "").all()]

ar = json.load(open(HERE / "arabic.json", encoding="utf-8"))
assert len(ar) == len(df), "Arabic file must have one entry per medicine"
rows = []
for (_, r), a in zip(df.iterrows(), ar):
    rows.append({"ar": r["Name (Arabic)"], "en": r["Name (English)"], "cat": r["Category"],
                 "ing": [r["Active ingredient"], a["ing"]], "uses": [r["Uses"], a["uses"]],
                 "dose": [r["Adult dose"], a["dose"]], "side": [r["Side effects"], a["side"]],
                 "warn": [r["Warnings & interactions"], a["warn"]], "alt": r["Alternatives"],
                 "img": r["Image search"], "yt": r["YouTube search"]})
json.dump(rows, open(HERE / "medicines_clean.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
json.dump(report, open(HERE / "cleaning_report.json", "w"), indent=1)
print("Cleaning done:", report)
