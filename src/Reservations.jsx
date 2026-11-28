import {useReservations} from "./useReservations";
import {Link} from 'react-router-dom';

import {reservationReducer} from './reservationReducer.js'

export default function Reservations(){
    const {reservations : listeReservation,
        chargement : loading,
        erreur : error} = useReservations("/reservations.json");

    const renommage = {
        type: "rerservations/renommer",
        payload: {id: 102, nom : "Salma Benali"}
        };

    function renommageClick(){
        const resultat = reservationReducer(listeReservation, renommage);
        console.log("avant "+listeReservation.find(r=>r.id===102)?.nom);
        console.log("après "+resultat.find(re=>re.id===102)?.nom);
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