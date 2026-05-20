import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const HelloWorld: React.FC<{
    titleText: string;
    titleColor: string;
}> = ({ titleText, titleColor }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = spring({
        frame,
        fps,
        config: {
            damping: 10,
        },
    });

    return (
        <AbsoluteFill
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: 100,
                backgroundColor: 'white',
            }}
        >
            <div style={{ opacity, color: titleColor }}>{titleText}</div>
        </AbsoluteFill>
    );
};
