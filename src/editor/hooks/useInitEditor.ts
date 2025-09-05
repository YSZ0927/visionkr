import React from "react";
import { StoreContext, useCreateEditorStore } from "../context";

export const useInitEditor = () => {
  const editorStore = useCreateEditorStore();
  return {
    StoreContext,
    editorStore,
  };
};
