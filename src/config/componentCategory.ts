import {
  ArrowLeftRight,
  Badge,
  BoomBox,
  CircleAlert,
  Microwave,
  SquareOff,
  SquarePlus,
  TextCursorInput,
} from "lucide-react";

export const COMPONENT_CATEGORIES = [
  {
    title: "Forms",
    items: [
      {
        title: "Button",
        icon: SquarePlus,
      },
      {
        title: "Input",
        icon: TextCursorInput,
      },
      {
        title: "Checkbox",
        icon: SquareOff,
      },
      {
        title: "Radio",
        icon: BoomBox,
      },
      {
        title: "Switch",
        icon: ArrowLeftRight,
      },
    ],
  },
  {
    title: "Feedback",
    items: [
      { title: "Alert", icon: CircleAlert },
      { title: "Badge", icon: Badge },
      { title: "Toast", icon: Microwave },
    ],
  },
];
