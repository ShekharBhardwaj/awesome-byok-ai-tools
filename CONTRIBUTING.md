# Add or correct a tool

`README.md` is written by a script from [BYOAIK's open dataset](https://www.byoaik.com/developers/), so a change made to it by hand is lost at the next update. Please use one of these ways instead.

## Add a tool

Use the [form on BYOAIK](https://www.byoaik.com/submit/). It asks for an email address, but you need no account. We read the tool's code or documentation before we list it, and then it appears here too.

A tool belongs here if:

- it runs on your own API key;
- it is looked after: its makers have not ended it, its repository is not archived, and it has had a commit in the past year;
- BYOAIK has no security warning on it.

Closed source tools are welcome. Their entries rest on what the vendor says, and the list shows that.

## Correct an entry

[Open an issue](https://github.com/ShekharBhardwaj/awesome-byok-ai-tools/issues/new/choose), or press "Report a problem" on the tool's page on BYOAIK. A link to the code or the documentation helps most. A confirmed mistake is corrected the same day and recorded in the [corrections log](https://www.byoaik.com/corrections/).

## Change the text or the script

The words around the tables are in `README.template.md`, and everything else is in `build.mjs`. To see the result, run `node build.mjs`. Pull requests are welcome.
