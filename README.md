# 3D 圣诞记忆树

在极夜雪景中播放星尘开场，可逐幕推进或跳到记忆树。树可展开和聚合，也可回放开场。首次进入时摄像头关闭，可在设置中主动开启单手控制。照片和心愿保存在当前浏览器。

## 项目来源与本版改动

本演示基于 Harry Xu 的 [SUertee/3d-interactive-christmas-tree](https://github.com/SUertee/3d-interactive-christmas-tree)，保留 [原项目 MIT 许可](ORIGINAL-PROJECT-LICENSE.txt)。展示的是在原项目上继续制作的版本，包含分幕星尘开场、极夜雪景、记忆树展开与聚合，以及照片和心愿交互。

## 采用的依赖和素材

- [mrdoob/three.js](https://github.com/mrdoob/three.js) 和 [pmndrs/react-three-fiber](https://github.com/pmndrs/react-three-fiber) 用于三维渲染。
- [google-ai-edge/mediapipe](https://github.com/google-ai-edge/mediapipe) 用于单手识别。 [手势模型说明](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer)
- [nrohozen/santa-tracker](https://github.com/nrohozen/santa-tracker) 提供 Quaternius 的驯鹿模型文件，[Kaaviya-S-S/Christmas-Scene](https://github.com/Kaaviya-S-S/Christmas-Scene) 收录了 Tomato Owl 的 Jolly Santa 模型。 [模型署名与许可](sleigh/CREDITS.txt)
- 雪地材质来自 [Poly Haven Snow 02](https://polyhaven.com/a/snow_02)（CC0）。演示音乐 Winter Lights 为本演示合成。

其余浏览器依赖和许可见 [第三方许可](third-party/README.md)。
