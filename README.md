# YouWords (VySliv)

YouWords, VySliv in Ukrainian and Russian, is a dictionary, a book reader and flashcards for iPhone and iPad: English for Ukrainian and Russian speakers, Polish for Ukrainian speakers.

This repository holds:

- the app's [privacy policy](https://petroleg.github.io/vysliv/privacy.html) and [support page](https://petroleg.github.io/vysliv/support.html) (`docs/`, served by GitHub Pages);
- the license, sources and attribution of the dictionary data shipped in the app (below);
- [issues](https://github.com/petroleg/vysliv/issues) for support questions and corrections.

The app's source code is not part of this repository.

## Dictionary data

The app ships an English-Ukrainian dictionary database and an NGSL 1.2 word deck. They are not offered as a separate download.

### License

The dictionary data in the app (`dictionary.sqlite`, `ngsl-deck.json`) is an adaptation of the sources below
and is licensed under the [Creative Commons Attribution-ShareAlike 4.0 International License](https://creativecommons.org/licenses/by-sa/4.0/) (full text in `LICENSE`).
The adaptation combines the sources, adds Ukrainian translations, edits senses and examples, and assigns CEFR levels.
The pronunciation recordings used by the app keep their own licenses (public domain, CC0 or CC BY), listed per file in the `audio` table.

### Sources and attribution

- **Wiktionary** (senses, translations, examples, relations, categories, etymology), via [kaikki.org](https://kaikki.org), CC BY-SA 4.0 / GFDL. Page histories: [en.wiktionary.org](https://en.wiktionary.org).
- **Open English WordNet 2025**, Princeton WordNet and the Open English Wordnet team, CC BY 4.0.
- **Tatoeba** example sentences, [tatoeba.org](https://tatoeba.org), CC BY 2.0 FR; authors per sentence in `example_extra.author`.
- **wordfreq** by Robyn Speer, CC BY-SA 4.0 (frequency ranks; its data includes Google Books Ngram, SUBTLEX and OpenSubtitles).
- **CEFR-J Wordlist Version 1.5**, Tono Laboratory, Tokyo University of Foreign Studies (levels A1-B2), free for research and commercial use with citation.
- **Octanove Vocabulary Profile C1/C2 1.0**, CC BY-SA 4.0 (levels C1-C2), via openlanguageprofiles/olp-en-cefrj.
- **New General Service List 1.2**, Browne, C., Culligan, B., Phillips, J. (2013), [newgeneralservicelist.com](https://www.newgeneralservicelist.com), CC BY-SA 4.0.
- **CMUdict** (US pronunciations), Carnegie Mellon University, BSD-2-Clause.
- **Britfone** (UK pronunciations), Jose Llarena, MIT.
- **English Wikipedia** (collocation statistics), CC BY-SA 4.0.
- **Wikimedia Commons** pronunciation recordings, public domain, CC0 or CC BY; author, license and file page per recording in the `audio` table. The recordings were converted to compressed mono audio.
