import React from 'react'
import './Scroll.css'
import imga from '../../Asserts/CHAKARAVARTHI S_Photo.jpg';
import { IoLogoHtml5 } from "react-icons/io5";
import { IoLogoCss3 } from "react-icons/io";
import { RiJavascriptFill } from "react-icons/ri";
import { RiBootstrapLine } from "react-icons/ri";
import htmllog from '../../Asserts/icons8-html-48.png';
import csslog from '../../Asserts/icons8-css-48.png';
import scriptlog from '../../Asserts/icons8-javascript-48.png';
import javalog from '../../Asserts/icons8-java-48.png';
import bootlog from '../../Asserts/icons8-bootstrap-48.png';
import reactlog from '../../Asserts/icons8-react-native-48.png';
import gitlog from '../../Asserts/icons8-github-48.png';
import firelog from '../../Asserts/icons8-firebase-48.png';
export default function Scroll() {
  return (
    <div className='skills-section'>
      <h1 className='skill'>My Skills</h1>
      <div class="wrapper">
  <div className="item item1"><img src={htmllog} className='imgs'></img></div>
  <div className="item item2"><img src={csslog} className='imgs'></img></div>
  <div className="item item3"><img src={scriptlog} className='imgs'></img></div>
  <div className="item item4"><img src={javalog} className='imgs'></img></div>
  <div className="item item5"><img src={bootlog} className='imgs'></img></div>
  <div className="item item6"><img src={reactlog} className='imgs'></img></div>
  <div className="item item7"><img src={gitlog} className='imgs'></img></div>
  <div className="item item8"><img src={firelog} className='imgs'></img></div>
</div>
    </div>
  )
}
