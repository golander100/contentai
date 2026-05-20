import { Composition } from 'remotion';
import { HelloWorld } from './HelloWorld.js';

export const Main = () => {
    return (
        <>
            <Composition
                id="HelloWorld"
                component={HelloWorld}
                durationInFrames={150}
                fps={30}
                width={1920}
                height={1080}
                schema={null}
                defaultProps={{
                    titleText: 'AI Content OS',
                    titleColor: 'black',
                }}
            />
        </>
    );
};
