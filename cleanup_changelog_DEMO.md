# Spreadsheet Cleanup Change Log (DEMO Sample)

- **Generated (UTC):** `2026-12-06 15:29 UTC`
- **Source Input:** `messy_catalog_before_DEMO.csv` *(Synthetic DEMO dataset)*
- **Cleaned CSV (UTF-8 BOM):** `clean_catalog_after_DEMO.csv`
- **Cleaned Excel Workbook:** `clean_catalog_after_DEMO.xlsx` *(2 sheets: `Cleaned_Data` + `Change_Log`, text cells typed explicitly to preserve leading zeros)*
- **Agreed Deduplication Key:** `sku`

## Summary Metrics

| Metric | Count |
| --- | ---: |
| Input rows | `20` |
| Output unique rows | `16` |
| Duplicate rows removed/merged | `4` |
| Leading-zero SKUs preserved (`00...`) | `16` |
| Dangerous formula cells neutralized (`=`, `+`, `-`, `@`) | `4` |
| Missing prices explicitly flagged | `1` |
| Missing emails explicitly flagged | `2` |

## Detailed Change Log

| Source Line | SKU | Action | Detail |
| ---: | --- | --- | --- |
| `3` | `00105` | `DUPLICATE_DROPPED` | Removed duplicate row at line 3. |
| `5` | `00482` | `DUPLICATE_REPLACED_WITH_RICHER` | Kept more complete record from line 5 over earlier incomplete row. |
| `6` | `00019` | `FORMULA_SANITIZED` | Neutralized leading formula character in `notes` ("=CMD|' /C calc'!A0" -> "'=CMD|' /C calc'!A0"). |
| `8` | `00910` | `DUPLICATE_DROPPED` | Removed duplicate row at line 8. |
| `9` | `00231` | `FORMULA_SANITIZED` | Neutralized leading formula character in `notes` ('@SUM(A1:A5) тестовий рядок' -> "'@SUM(A1:A5) тестовий рядок"). |
| `12` | `00777` | `FORMULA_SANITIZED` | Neutralized leading formula character in `notes` ("-2+3+cmd|' /C calc'!A0" -> "'-2+3+cmd|' /C calc'!A0"). |
| `15` | `00340` | `DUPLICATE_DROPPED` | Removed duplicate row at line 15. |
| `16` | `00999` | `FORMULA_SANITIZED` | Neutralized leading formula character in `notes` ('+1+1 перевірка формули' -> "'+1+1 перевірка формули"). |
