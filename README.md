# Turkey Excursion Guide

Build a checklist for a day ashore or a hotel pickup. Choose your priorities and take a short list of questions to your guide.

[Open the interactive tool](https://muratbasar.github.io/turkey-excursion-guide/) · [Download the project](https://github.com/muratbasar/turkey-excursion-guide/archive/refs/heads/main.zip)

## Prepare for two kinds of pickup

Choose a cruise port and an outdoor site. You will see reminders about the boarding deadline and walking surfaces, followed by questions about the return margin, shade and total cost.

Switch to a hotel and add a family visit. The terminal question changes to one about vehicle access at the hotel, and the list now includes child seats. Download the list as a plain UTF-8 text file and edit it before sharing. The tool does not send messages.

## Run locally

Extract the archive and open `index.html` in a browser. The tool works from the local files without a build step or a network connection. It keeps inputs in the tab and uses no analytics or external scripts. Use **Print** to save a PDF.

The calculations and interface live in `app.js`. Run `node --test test.cjs` with Node.js 20 or newer to check the logic. No packages are required.

## Planning references

These related pages on **excursionturkey.com** are part of the publisher’s travel portfolio.

- [Turkey Shore Excursions](https://excursionturkey.com/en/ephesus-shore-excursions/) — Review port pickup details for Ephesus.
- [Private Turkey Excursions](https://excursionturkey.com/en/tours/) — Compare starting points and included services.
- [Turkey Day Trips](https://excursionturkey.com/en/tours-from-istanbul/) — Check departure arrangements for day trips from Istanbul.
