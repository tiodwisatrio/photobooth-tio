import { useRef, useCallback, forwardRef, useImperativeHandle } from 'react';
import Webcam from 'react-webcam';

const Camera = forwardRef(({ filter, onCapture }, ref) => {
  const webcamRef = useRef(null);

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (imageSrc && onCapture) {
      onCapture(imageSrc);
    }
    return imageSrc;
  }, [onCapture]);

  useImperativeHandle(ref, () => ({
    capture,
    getScreenshot: () => webcamRef.current?.getScreenshot(),
  }));

  const videoConstraints = {
    width: 640,
    height: 480,
    facingMode: 'user',
  };

  const filterStyles = {
    none: '',
    grayscale: 'grayscale(100%)',
    sepia: 'sepia(100%)',
    vintage: 'sepia(50%) contrast(90%) brightness(90%)',
    warm: 'sepia(30%) saturate(140%)',
    cool: 'saturate(80%) hue-rotate(180deg)',
    bright: 'brightness(120%) contrast(110%)',
    noir: 'grayscale(100%) contrast(120%)',
  };

  return (
    <div className="relative rounded-lg overflow-hidden bg-black">
      <Webcam
        ref={webcamRef}
        audio={false}
        screenshotFormat="image/png"
        videoConstraints={videoConstraints}
        className="w-full h-auto"
        style={{ filter: filterStyles[filter] || '' }}
        mirrored={true}
      />
    </div>
  );
});

Camera.displayName = 'Camera';

export default Camera;
