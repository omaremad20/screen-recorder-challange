import {
  FastForward,
  Laptop,
  Mic,
  Pause,
  Timer,
  Volume,
  Webcam,
} from "lucide-react";

const featuresData = [
  {
    title: "Fast To Start",
    describtion:
      "You Can Start Fastly And Record Your Screen And Download Video !",
    icon: <FastForward size={32} />,
  },
  {
    title: "Mic",
    describtion: "You Can Enable Mic While You Record.",
    icon: <Mic size={32} />,
  },
  {
    title: "System Volume",
    describtion: "You Can Add System Volume To The Video You Record.",
    icon: <Laptop size={32} />,
  },
  {
    title: "Record With WebCam",
    describtion: "You Can Enable Camera While Record.",
    icon: <Webcam size={32} />,
  },
  {
    title: "Choose Volume Source",
    describtion:
      "Choose Between Mic And System Volume or Do Both In one Time !",
    icon: <Volume size={32} />,
  },
  {
    title: "Pause & Resume",
    describtion: "You Can Pause And Resume in anytime You record.",
    icon: <Pause size={32} />,
  },
  {
    title: "Timer On",
    describtion: "Video time is calculted while record.",
    icon: <Timer size={32} />,
  },
];

export { featuresData };
