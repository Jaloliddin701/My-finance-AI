import { Composition, Folder } from "remotion";
import { PromoVideo } from "./PromoVideo";
import { HookScene } from "./scenes/HookScene";
import { BrandScene } from "./scenes/BrandScene";
import { ChatScene } from "./scenes/ChatScene";
import { StatsScene } from "./scenes/StatsScene";
import { FeaturesScene } from "./scenes/FeaturesScene";
import { CtaScene } from "./scenes/CtaScene";

const W = 1080;
const H = 1920;
const FPS = 30;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Promo-Scenes">
        <Composition id="Hook" component={HookScene} width={W} height={H} fps={FPS} durationInFrames={105} />
        <Composition id="Brand" component={BrandScene} width={W} height={H} fps={FPS} durationInFrames={90} />
        <Composition id="Chat" component={ChatScene} width={W} height={H} fps={FPS} durationInFrames={165} />
        <Composition id="Stats" component={StatsScene} width={W} height={H} fps={FPS} durationInFrames={135} />
        <Composition id="Features" component={FeaturesScene} width={W} height={H} fps={FPS} durationInFrames={105} />
        <Composition id="CTA" component={CtaScene} width={W} height={H} fps={FPS} durationInFrames={105} />
      </Folder>
      {/* 705 frames of scenes − 5 transitions × 15 frames = 630 frames (21 s) */}
      <Composition id="PromoVideo" component={PromoVideo} width={W} height={H} fps={FPS} durationInFrames={630} />
    </>
  );
};
