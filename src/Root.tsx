import {Composition, Series} from 'remotion';
import {FPS, IDS, loadReel, ReelData} from './data';
import {Reel} from './Reel';
import {ThumbLong, ThumbLongProps, ThumbReel, ThumbReelProps} from './Thumb';

const One = ({data}: {data?: ReelData}) => (data ? <Reel data={data} /> : null);

const Long = ({all}: {all: ReelData[]}) => (
  <Series>
    {all.map((d) => (
      <Series.Sequence key={d.id} durationInFrames={d.frames}>
        <Reel data={d} />
      </Series.Sequence>
    ))}
  </Series>
);

export const Root = () => (
  <>
    {IDS.map((id) => (
      <Composition key={id} id={id} component={One} fps={FPS} width={1080} height={1920}
        durationInFrames={1} defaultProps={{}}
        calculateMetadata={async () => {
          const data = await loadReel(id);
          return {durationInFrames: data.frames, props: {data}};
        }} />
    ))}
    <Composition id="long" component={Long} fps={FPS} width={1920} height={1080}
      durationInFrames={1} defaultProps={{all: [] as ReelData[]}}
      calculateMetadata={async () => {
        const all = await Promise.all(IDS.map(loadReel));
        return {durationInFrames: all.reduce((n, d) => n + d.frames, 0), props: {all}};
      }} />
    <Composition id="ThumbReel" component={ThumbReel} fps={FPS} width={1080} height={1920}
      durationInFrames={1}
      defaultProps={{id: IDS[0] ?? 'reel01', frame: 90, cover: '', coverSub: '', episode: ''} as ThumbReelProps}
      calculateMetadata={async ({props}) => {
        const data = await loadReel(props.id);
        return {props: {...props, data}};
      }} />
    <Composition id="ThumbLong" component={ThumbLong} fps={FPS} width={1280} height={720}
      durationInFrames={1}
      defaultProps={{reelId: IDS[0] ?? 'reel01', frame: 90, cover: '', coverSub: '', episode: ''} as ThumbLongProps}
      calculateMetadata={async ({props}) => {
        const data = await loadReel(props.reelId);
        return {props: {...props, data}};
      }} />
  </>
);