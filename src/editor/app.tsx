"use client";
import { Flex } from "antd";
import { LibraryItems } from "./components/library-items";
import { useInitEditor } from "./hooks/useInitEditor";
import "./index.scss";

export default function Editor() {
  const { editorStore, StoreContext } = useInitEditor();
  return (
    <StoreContext.Provider value={editorStore}>
      <Flex>
        <LibraryItems />
        <Flex className="container design-stage-grid" flex={1}>
          <canvas id="canvas" />
        </Flex>
      </Flex>
    </StoreContext.Provider>
  );
}
