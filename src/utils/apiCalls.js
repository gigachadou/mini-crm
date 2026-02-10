export function reducerForAPICalls(state, action) {
    switch (action.type) {
        case "SET_DATA":
            return action.payload;

        case "DELETE":
            return state.filter((lead) => lead.id !== action.payload);

        case "ADD":
            return [...state, action.payload];

        case "EDIT":
            return state.map((lead) => (lead.id === action.payload.id ? action.payload : lead));

        default:
            return state;
    }
}
