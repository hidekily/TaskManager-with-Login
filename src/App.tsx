import { APITester } from "./APITester";

//import css
import "./Frontend/styles/index.css"
import "./Frontend/styles/NavBar.css"
//import react
import { useState, lazy, useEffect, useRef, useEffectEvent, Suspense} from "react";
//import containers com lzy
const Navbardiv = lazy(() => import('./Frontend/layouts/nav_container'))
//import zod
//import express


export function App() {
  useEffect(() =>{
    document.title = 'task manager'
  })

  return (
    <>
      <Suspense fallback={<div>Carregando</div>}>
        <Navbardiv/>
      </Suspense>
    </>
  );
}

export default App;
