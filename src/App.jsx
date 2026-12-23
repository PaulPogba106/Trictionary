import { useEffect, useState } from "react"
import { 
  ArrowRightLeft, 
  ClipboardPaste, 
  Eraser, 
  Copy, 
  QuestionMark,
  Moon,
  Sun  } from 'lucide-react'
import { Translator } from 'runonweb/translate'



export default function App() {
  const [colorChanged, setColorChanged] = useState(JSON.parse(window.localStorage.getItem("Key"))) //immediately asks for the value
  const [sw, setSw] = useState(false)
  const [dictionarysetyet, setDictionarySetYet] = useState(false)
  const [search, setSearch] = useState("")
  const [translation, setTranslation] = useState("")

  // Asks for the color of the bg based of the stored boolean value
  // of colorChanged in the background
  useEffect(() => {
    if (colorChanged) {
      document.getElementById("outer-div").style.backgroundColor =  "#434343" 
      document.getElementById("big-div").style.backgroundColor =  "#D6D3D3" 
    }
     else {
      document.getElementById("outer-div").style.backgroundColor =  "white" 
      document.getElementById("big-div").style.backgroundColor =  "white" 
     }
  })

  // Stores the boolean value (true or false)
  // whenever the button is clicked
  useEffect(() => {
    window.localStorage.setItem("Key", JSON.stringify(colorChanged))
  }, [colorChanged])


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
          <h2>${data.meanings[i].synonyms == "" ? `` : `Synonyms: ${data.meanings[i].synonyms.join(', ')}`}</h2>
        <br>
          <h2>${data.meanings[i].antonyms == "" ? `` : `Antomyms: ${data.meanings[i].antonyms.join(', ')}`}</h2>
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
const LightSaber = () => { if (!dictionarysetyet ) { setDictionarySetYet(true); document.getElementById("q").style.color = "#433bff"} else if (dictionarysetyet && !document.getElementById("a").innerHTML === "") {document.getElementById("a").innerHTML = ""; setDictionarySetYet(false); document.getElementById("q").style.color = "black"} else { setDictionarySetYet(false); document.getElementById("q").style.color = "black"}}
  if (dictionarysetyet && search.length < 2) { setDictionarySetYet(false); document.getElementById("q").style.color = "black"}


const changeColor = () => {
  if (!colorChanged) {
    setColorChanged(true)
  }
  else {
    setColorChanged(false)
  }

     
}

  return (
      <section id="outer-div" className="outer-div">
        <span onClick={changeColor}>
          {!colorChanged
          ? <Moon color="#000000" strokeWidth={2.25} />
          : <Sun color="#d4c600" strokeWidth={2.25} />}
          </span>
        <div id="big-div" className="big-div">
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


