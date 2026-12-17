import{useReservations} from "./useReservations";
import {produce} from "immer";

export default function TestImmer(){

    const{reservations : reservations,
        chargement : loading,
        erreur: error
        } = useReservations("/reservations.json");

    const nouvellesReservations = produce(reservations, draft => {
      const reservation = draft.find(r => r.id === 101);
      if (reservation) {
        reservation.nom = "Lina";
      }
      draft.push({ id: 3, nom: "Malak" });
    });


    return(

   <section className="panneau" aria-label="testImmer">
   <h2> Reservation originale</h2>
   <ul>{reservations.filter(r => String(r.id)==="101").map(r => (
       <li> {r.id}-{r.nom}</li>))}
       </ul>


    <h2> Reservation après immer</h2>
       <ul>{nouvellesReservations.filter(r => String(r.id)==="101" || String(r.id)==="3" ).map(r => (
           <li> {r.id}-{r.nom}</li>))}
           </ul>

   </section>
    )


}