import {configureStore} from '@reduxjs/toolkit';
import {reservationReducer} from "./reservationReducer"

export async function creerStore(){
    const reponse = await fetch("reservations.json").then(
        reponse => reponse,
        () => null
    );

    if(!reponse?.ok) return null;

    const reservations = await reponse.json().then(
        donnees => donnees,
        () => null
    );

    if(!Array.isArray(reservations)) return null;

    return configureStore({
        reducer : {reservations : reservationReducer},
        preloadedState : {reservations}
    });

}