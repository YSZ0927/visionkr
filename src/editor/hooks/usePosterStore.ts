import { useLocalObservable } from 'mobx-react-lite';
import React from 'react';

export const Context = React.createContext(null);

export const useCreatePosterState = () => {
  return useLocalObservable(() => ({
    poster: null!,
    zoom: 0,
  }));
};
