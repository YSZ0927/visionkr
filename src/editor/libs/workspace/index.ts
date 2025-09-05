// import { type Poster } from '@/core/class/poster';

export const workspaceFields = {
  templateName: {
    label: '模版名称',
    component: 'SFInput',
    rules: { required: true },
    componentProps: {
      allowClear: true,
    },
  },
  backgroundImage: {
    label: '背景图片',
    component: 'SFUpload.Dragger',
    // componentProps: {
    //   onChange: ([url], poster: Poster) => {
    //     // TODO 需要设置全局loading
    //     poster.setBackgroundImage(url);
    //   },
    // } as any,
  },
};
