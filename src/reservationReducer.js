export function reservationReducer(state = [], action){
    switch(action.type){
        case "rerservations/renommer" :
            return state.map(res =>
                res.id===action.payload.id ?
                {...res, nom:action.payload.nom} : res
            )

        case "rerservations/supprimer" :
            return state.filter(res => res.id !==action.payload);

        case "rerservations/ajouter" :
                    return [...state, action.payload];

        default :
            return state ;
    }
}