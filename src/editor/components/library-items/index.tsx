import {
  FontSizeOutlined,
  FileImageOutlined,
  QrcodeOutlined,
  PlusCircleOutlined,
} from "@ant-design/icons";
import { Button, Drawer, Flex } from "antd";
import { nanoid } from "nanoid";
import React, { useState } from "react";
// import { createTextObject } from '../../libs/text';
import "./index.scss";

const leftMenu = [
  {
    id: "1",
    label: "添加",
    icon: <PlusCircleOutlined />,
  },
  {
    id: "1",
    label: "模版",
    icon: <PlusCircleOutlined />,
  },
  {
    id: "1",
    label: "素材",
    icon: <PlusCircleOutlined />,
  },
];

const libs = [
  {
    id: 1,
    // create: createTextObject,
    icon: <FontSizeOutlined style={{ fontSize: "28px" }} />,
    label: "文本",
  },
  {
    id: 2,
    // create: createTextObject,
    icon: <FileImageOutlined style={{ fontSize: "28px" }} />,
    label: "图片",
  },
  {
    id: 3,
    // create: createTextObject,
    icon: <QrcodeOutlined style={{ fontSize: "28px" }} />,
    label: "二维码",
  },
];
export const LibraryItems: React.FC = () => {
  const [open, setOpen] = useState(false);
  // const posterState = usePosterState();

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  const onDragEnd = (
    e: React.DragEvent<HTMLDivElement>,
    item: { id: number; icon: React.JSX.Element; label: string }
  ) => {
    console.log(e, item);
    // const { width, zoomX, height, left, top } = posterState.poster.getPosterInfo() as any;
    // const { clientX, clientY } = e;
    // const right = +left + width * zoomX;
    // const bottom = +top + height * zoomX;
    // const canvasOffset = posterState.poster._offset;
    // const drawLeft = clientX - canvasOffset.left;
    // const drawTop = clientY - canvasOffset.top;
    // if (drawLeft > left && drawLeft < right && drawTop < bottom && drawTop > top) {
    //   const com = item.create({
    //     left: drawLeft,
    //     top: drawTop,
    //     scaleX: zoomX,
    //     scaleY: zoomX,
    //     id: nanoid(10),
    //   });
    //   posterState.poster.add(com);
    //   posterState.poster.setActiveObject(com);
    // }
  };

  return (
    <>
      {/* <Button type="primary" className="library-btn" onClick={showDrawer}>
        Open
      </Button> */}
      <Flex vertical className="left-menu">
        {libs.map((el) => (
          <div
            draggable
            onDragEnd={(e) => onDragEnd(e, el)}
            className="lib-card"
            key={el.id}
            onClick={() => {
              // const {
              //   width = 0,
              //   zoomX,
              //   height = 0,
              //   left = 0,
              //   top = 0,
              // } = posterState.poster.getPosterInfo() ?? {};
              // const com = el.create({
              //   left: width / 2 + left,
              //   top: height / 2 + top,
              //   scaleX: zoomX,
              //   scaleY: zoomX,
              //   id: nanoid(10),
              // });
              // posterState.poster.add(com);
              // posterState.poster.setActiveObject(com);
            }}
          >
            <div>{el.icon}</div>
            <div>{el.label}</div>
          </div>
        ))}
      </Flex>
      <Drawer
        title="素材库"
        width={320}
        placement="left"
        mask={false}
        closable={false}
        onClose={onClose}
        open={open}
        getContainer={false}
      >
        <div className="libs-container">
          {libs.map((el) => (
            <div
              draggable
              onDragEnd={(e) => onDragEnd(e, el)}
              className="lib-card"
              key={el.id}
              onClick={() => {
                // const {
                //   width = 0,
                //   zoomX,
                //   height = 0,
                //   left = 0,
                //   top = 0,
                // } = posterState.poster.getPosterInfo() ?? {};
                // const com = el.create({
                //   left: width / 2 + left,
                //   top: height / 2 + top,
                //   scaleX: zoomX,
                //   scaleY: zoomX,
                //   id: nanoid(10),
                // });
                // posterState.poster.add(com);
                // posterState.poster.setActiveObject(com);
              }}
            >
              <div>{el.icon}</div>
              <div>{el.label}</div>
            </div>
          ))}
        </div>
      </Drawer>
    </>
  );
};
