import { useState } from "react"
import { ArrowRightLeft, ClipboardPaste, Eraser, Copy, QuestionMark  } from 'lucide-react'
import { Translator } from 'runonweb/translate'

export default function App() {
  const [sw, setSw] = useState(false)
  const [dictionarysetyet, setDictionarySetYet] = useState(false)
  const [search, setSearch] = useState("")
  const [translation, setTranslation] = useState("")



// Translation API
async function DavidDeGea(){
  const t = new Translator({ from: sw? 'sv' : 'en', to: sw? 'en' : 'sv' })
  const { text }  = await t.translate(search)
  setTranslation(text)
}

   // Dictionary API
async function NGoloKante() {
  let output = ""
  const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${sw ? translation : search}`)
  const [data] = await res.json()

  for (let i = 0; i < data.meanings.length; i++) {
    output += `
    <hr>
      <h3>${i + 1}/${data.meanings.length} meanings available</h3>
    <hr>
    
    <br>
    `
    for (let y = 0; y < data.meanings[i].definitions.length; y++) {
        output += `
          <h1>${sw ? translation : search}</h1>
        <br>
          <h2>${data.meanings[i].definitions[y].definition}</h2>
          <h3>${y + 1}/${data.meanings[i].definitions.length} definitions available</h3>
        <br>
          <h2>${data.meanings[i].synonyms == "" ? `` : `Synonyms: ${data.meanings[i].synonyms}`}</h2>
        <br>
          <h2>${data.meanings[i].antonyms == "" ? `` : `Antomyms: ${data.meanings[i].antonyms}`}</h2>
          <i>${data.meanings[i].definitions[y].example == undefined ? "" : `${data.meanings[i].definitions[y].example}`}</i>
          <br>
        <br>
        `
      }
    }


document.getElementById("a").innerHTML = output
setDictionarySetYet(true)
}



// Setter for Search + API Fetcher
const throwaway = (e) => { setSearch(e.target.value); DavidDeGea(); NGoloKante(); }

// Copy from ClipBoard
async function TomatoPaste() { const text = await navigator.clipboard.readText(); setSearch(text)}

// Reset
const LostToVettori = () => { setSearch(""); setTranslation(""); document.getElementById("a").innerHTML = ""; setDictionarySetYet(false); document.getElementById("q").style.color = "black"}

// Boolean switcher #1
const LightSwitch = () => {if (!sw) { setSw(true); } else { setSw(false); } }

// Boolean switcher #2
const LightSaber = () => { if (!dictionarysetyet ) { setDictionarySetYet(true); document.getElementById("q").style.color = "#f1c6c6"} else if (dictionarysetyet && !document.getElementById("a").innerHTML === "") {document.getElementById("a").innerHTML = ""; setDictionarySetYet(false); document.getElementById("q").style.color = "black"} else { setDictionarySetYet(false); document.getElementById("q").style.color = "black"}}
  if (dictionarysetyet && search.length < 2) { setDictionarySetYet(false); document.getElementById("q").style.color = "black"}

  return (
      <section className="outer-div">
        <div className="big-div">
          <div className="medium-div">
            <h2>{sw ? "Svenska" : "English"}</h2>
              <div className="icons">
                <ClipboardPaste onClick={TomatoPaste}/>
                <Eraser onClick={LostToVettori}/>
              </div>
              <textarea
              autoFocus
              id="test"
              onChange={throwaway}
              value={search}
              className="small-div"
              placeholder="Whenever your ready..."
              type="text"
              />
        </div>


          {search.length > 1 ? "" :  <ArrowRightLeft onClick={LightSwitch} className="btn"/>}
          {search.length < 2 ? "" :  <QuestionMark id="q" onMouseOver={LightSaber}/>}


        <div className="medium-div">
            <h2>{sw ? "English" : "Swedish"}</h2>
              <div className="icons">
                <Copy onClick={() => navigator.clipboard.writeText(translation)}/>
              </div>
              <textarea
              type="text"
              readOnly
              value={translation}
              className="small-div"
              placeholder="Translation should be here"
              />
          </div>

          {dictionarysetyet ? <div id="a" className="diction"/> : "" }


        </div>
      </section>
  )
}


