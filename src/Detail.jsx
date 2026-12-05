import {useParams} from 'react-router-dom';

import {useSelector} from "react-redux";

export default function Detail(){

    const {id} = useParams();
    const reservations = useSelector(state => state.reservations);
    const res = reservations.find(x => String(x.id)===id);

    return (
        <p>{res.nom} : {res.duree} => {res.total}</p>
        );

    }