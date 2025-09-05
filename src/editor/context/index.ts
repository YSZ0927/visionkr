import React from 'react';
import { useLocalObservable } from 'mobx-react-lite';

export const StoreContext = React.createContext({});

export const useCreateEditorStore = () => {
  return useLocalObservable(() => ({
    poster: null!,
    zoom: 0,
  }));
};