import {useReservations} from "./useReservations";
import {Link} from 'react-router-dom';

import {reservationReducer} from './reservationReducer.js';

import {useSelector, useDispatch} from "react-redux";

export default function Reservations(){
    const listeReservation = useSelector(state => state.reservations);
    const dispatch = useDispatch();

    const total = listeReservation.reduce((somme,r) => {
        return somme + Number(r.total);
        },0);

    const renommage = {
        type: "rerservations/renommer",
        payload: {id: 102, nom : "Salma Benali"}
        };

    function renommageClick(){
        dispatch(renommage);
        }

    const suppression = {
        type: "rerservations/supprimer",
        payload: 102
        };

    function suppressionClick(){
            const resultat = reservationReducer(listeReservation, suppression);
            console.log("avant "+listeReservation.length);
            console.log("après "+resultat.length);
            }

    const ajouter = {
            type: "rerservations/ajouter",
            payload: {id: 103, nom : "Doha", total : 500}
            };

    function ajouterClick(){
            dispatch(ajouter);
            }

    return (
        <section className="panneau" aria-label="Réservations">
                <h2>Réservations enregistrées</h2>
                <button
                    type="button"
                    onClick={renommageClick}
                > Renommer</button>

                <button
                    type="button"
                    onClick={suppressionClick}
                > Supprimer</button>
                <button
                    type="button"
                    onClick={ajouterClick}
                > Ajouter</button>
                <p> Total des réservations : {total} </p>
                {listeReservation.length === 0 && <p className="attente">Aucune réservation enregistrée.</p>}
                {listeReservation.map(res => (
                  <div key={res.id} className="reservation">
                    <p>{res.id} : {res.nom}</p>
                    <Link to={`/reservations/${res.id}`}>Voir détail</Link>
                  </div>
                ))}
              </section>
        );
}