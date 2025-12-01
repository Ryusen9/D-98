import { GridScan } from "./GridScan";
import TextType from "./TextType";
import { HoverBorderGradient } from "./ui/hover-border-gradient";

const Hero = () => {
  return (
    <section className="min-h-screen w-full relative flex items-center justify-center overflow-hidden">
      {/* Backgrounds */}
      <div className="absolute top-0 left-0 h-full w-full bg-black z-0">
        <GridScan
          sensitivity={0.3}
          lineThickness={1}
          linesColor="#ffffff"
          gridScale={0.1}
          scanColor="#FF9FFC"
          scanOpacity={0.4}
          enablePost
          bloomIntensity={0.6}
          chromaticAberration={0.002}
          noiseIntensity={0.01}
        />
      </div>
      {/* Content */}
      <div className="w-full h-full flex flex-col gap-2 items-center justify-center z-10 relative">
        <p className="backdrop-blur-md px-3 py-2 text-xs uppercase font-kanit text-white rounded-lg bg-gray-200/10">
          🚀 The batch from future is here. 
        </p>
        <TextType
          text={[
            "Introducing Batch D-98!",
            "A batch like no other.",
            "Welcome to the future!",
          ]}
          typingSpeed={75}
          pauseDuration={3500}
          showCursor={true}
          cursorCharacter="|"
          className="text-3xl md:text-6xl font-electrolize font-semibold text-white"
        />
        <p className="text-gray-300 text-xs">
          Experience innovation and excellence with Batch D-98.
        </p>
        <div className="mt-3">
          <HoverBorderGradient className="text-sm">
            Explore Batch D-98
          </HoverBorderGradient>
        </div>
      </div>
    </section>
  );
};
export default Hero;
