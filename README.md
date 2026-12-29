# Trictionary

Trictionary, a translator & dictionary widget, is a widget made with the purpose of translating in the english and swedish language, with the option to look up its definition.

## Update (29th December 2026)
Before today, I used Trictionary served from a Docker Container which started on-boot. Today however, Trictionary's now available as a public website, hosted by Vercel.
The website is available [here](https://trictionary-6twtxl6gz.vercel.app/)

## Functionalities

- Translate words/sentences from english to swedish
- Translate words/sentences from swedish to english
- Option to paste the sentence(s) to be translated from your clipboard
- Option to copy the finished translation to your clipboard
- Option to erase the input to start over
- Option to look up the definitions of the english word

## How it works

1. A state is copying whatever you're writing.
2. The writing is used by the [translation API](https://huggingface.co/midudev/firefox-translations)
3. The translation gets handed over to the right input
4. If you wish to seek the definition of the english word
   that you've either written or been translated, that gets
   translated to by a state copying it.

## Run locally on your machine

### Dependencies

- Internet Connection
- Any machine that can be connected to the internet of your choice

### Scripts

```
git clone https://github.com/AxlCartier/Trictionary.git
cd trictionary
npm i / npm install
npm run dev
```

## Limitations

I suck at this, and since I suck, this one
unfortunately does too.

The following are all current limitation to this widget:

- You'll need to press the space bar a few more times to get an accurate translation
- Pressed the ? button for the definition but nothing is showing up? Same here. You'll need to press the space bar
  to even fetch the [dictionary API](https://dictionaryapi.dev/)
- Why's there a scroll bar? Well, I originally wanted
  for the user to toggle between each meanings and defintions by the press of a button, but due to my
  cognitive shortcomings, that's yet to come to fruition.
  I chose the scroll bar for that reason.
- Mispeeleid? Don't bother. You'll need perfect spelling and grammar for it to work. No
  "Did you mean (word)?" 'round here
- Unless you have some time to spare, I wouldn't recommmend to translate from swedish to english
- Takes up a lot of storage

### Contributions

Yes please

### Status

This repository is currently in a beta version.
Any improvements towards this may lead to the first release of
one

## Acknowledgments

- All props go to [this wonderful creator](https://www.youtube.com/watch?v=ui0CFVttnTw)
- A thousand thanks to [this lovely user](https://stackoverflow.com/a/69014489/32706278)
- The API that's being used for the translation is [this one](https://huggingface.co/midudev/firefox-translations)
- The API that's used for the dictionary is [this one](https://dictionaryapi.dev/)
- Powered by [Vite](https://vite.dev/)
- Hosted on [Vercel](https://vercel.com)
- The template for this [README format](https://gist.github.com/DomPizzie/7a5ff55ffa9081f2de27c315f5018afc#project-title)
- The author of this [README format](https://gist.github.com/DomPizzie)
