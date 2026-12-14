# MathClip — Copy LaTeX anywhere

A tiny browser extension for math readers: click a formula on an arXiv or Wikipedia page and its LaTeX source is copied to your clipboard and saved to a local notebook.

## Install (developer mode, free)
1. Download this repo (Code → Download ZIP) and unzip.
2. Open `chrome://extensions` (or `edge://extensions`), enable **Developer mode**.
3. **Load unpacked** → select the unzipped folder.
4. Visit an arXiv HTML paper and click any formula. Click the MathClip icon to see your saved clips.

## How it works
- Reads the TeX annotation embedded in MathJax/MathML formulas (`application/x-tex`), so you get the exact source, not OCR.
- Clips are stored locally in your browser (`chrome.storage.local`). Nothing is uploaded.

## Roadmap
- Export notebook to Markdown / Anki cards
- More sites (MathOverflow, StackExchange, publisher HTML)
- Edge Add-ons store listing

Built as part of a ¥0 AI-product experiment series. Issues and ideas welcome.
