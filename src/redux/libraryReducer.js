const initialState = [];

function libraryReducer(state = initialState, action) {
  switch (action.type) {
    case 'ADD_SONG': {
      const songAlreadyExists = state.some((song) => song.id === action.payload.id);
      return songAlreadyExists ? state : [...state, action.payload];
    }
    case 'REMOVE_SONG':
      return state.filter((song) => song.id !== action.payload);
    default:
      return state;
  }
}

export default libraryReducer;
