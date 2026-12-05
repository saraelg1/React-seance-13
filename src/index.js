import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.js";
import "./style.css";

import {Provider} from "react-redux";
import {creerStore} from "./store";


const root = createRoot(document.getElementById("root"));

creerStore().then(str => {
    if(str===null){
        root.render(<p>Chargement des réservations impossible.</p>);
        return ;
    }
    root.render(<Provider store={str}><App/></Provider>);
});
