'use client'
import { useLocalObservable } from "mobx-react-lite";
import { StoreContext } from "../../editor/context";

const useCreateStore = () => {
  return useLocalObservable(() => ({
    poster: null!,
    zoom: 0,
  }));
};
export default function Editor() {
  const store = useCreateStore();
  return (
    <StoreContext.Provider value={store}>
      <div>aa</div>
    </StoreContext.Provider>
  );
}
