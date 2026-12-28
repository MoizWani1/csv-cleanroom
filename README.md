# CSV Cleanroom

Data preparation often starts with inconsistent CSV exports: duplicated product entries, whitespace, missing records and unwanted fields. Cleanroom gives users a safe, client-side preview of transformations without having to submit data to a web service. Built with semantic HTML, CSS and dependency-free JavaScript.

## Run
Open `index.html` locally or host this directory on GitHub Pages. Import a file (up to 5 MB), paste delimited text, or load the built-in synthetic inventory. Choose the delimiter and header setting, then trim whitespace, remove blank records or deduplicate on selected fields. Remove or rename columns and review original/clean views; select output delimiter and export all rows.

## Parsing and privacy
- Supports commas, tabs, or semicolons; quoted fields can contain delimiters, escaped quotes or embedded newlines. Handles UTF-8 BOM, CRLF, LF and CR.
- Rejects malformed quoting with line numbers; pads short records to the maximum width and labels missing header columns. Max 200 columns and 50,000 data records (plus optional header).
- No uploads, tracking, dependencies or persistence. The source file is never changed. Each transformation is reversible through controls or re-import. Only 100 records visible per preview page, but export contains all selected rows.
- Blank-row detection and whole-row duplicate detection happen on kept columns after optional trimming. Matching against one explicit original field instead lets you keep the first record for a duplicate ID even if other values differ.
- CSV is deliberately text-only. Values are not type-coerced: leading zeros, dates and identifiers stay text.

## Spreadsheet formula safety
CSV cells can be interpreted as formulas by some spreadsheet software. By default exports prefix formula-like values beginning with common trigger characters (including after whitespace) with an apostrophe, quote all fields, and escape quotes. This intentionally changes data including signed numbers; disable only for trusted data or controlled text-based imports. Spreadsheet application behavior varies, and this mitigation cannot guarantee safety after a file has been saved again. For data from an untrusted source, use the application’s text-only import workflow rather than opening a CSV directly. The preview never evaluates formulas.

## Tests
`node tests/csv.test.js` covers escaped quotes, commas, embedded newlines, BOM, missing cells, semicolon/CR records, malformed fields, trimming, blank rows, duplicates, column selection, safe quoting and formula-like prefixes.

## Format and security references
- [RFC 4180: Common Format and MIME Type for CSV Files](https://www.rfc-editor.org/rfc/rfc4180)
- [OWASP: CSV Injection](https://owasp.org/www-community/attacks/CSV_Injection)

## Live application

[Open the web app](https://moizwani1.github.io/csv-cleanroom/).

## Interface preview

![Desktop application preview](screenshots/desktop.png)

## Interface component attribution
The cleaning options use an adaptation of [PriyanshuGupta28's animated checkbox on Uiverse.io](https://uiverse.io/PriyanshuGupta28/massive-ape-73), under the MIT License. See [third-party notices](THIRD_PARTY_NOTICES.md). Embedded locally, no runtime dependency.
