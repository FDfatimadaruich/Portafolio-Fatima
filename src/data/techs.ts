import { AndroidLogo } from "@/components/logos/AndroidLogo";
import { CSSLogo } from "@/components/logos/CSSLogo";
import { FigmaLogo } from "@/components/logos/FigmaLogo";
import { FlutterLogo } from "@/components/logos/FlutterLogo";
import { HTMLLogo } from "@/components/logos/HTMLLogo";
import { IOSLogo } from "@/components/logos/IOSLogo";
import { JavascriptLogo } from "@/components/logos/JavascriptLogo";
import { MongoDBLogo } from "@/components/logos/MongoDBLogo";
import { MongooseLogo } from "@/components/logos/MongooseLogo";
import { NextJsLogo } from "@/components/logos/NextJsLogo";
import { NodeJsLogo } from "@/components/logos/NodeJsLogo";
import { PostgResSQLLogo } from "@/components/logos/PostgresSQLLogo";
import { ReactLogo } from "@/components/logos/ReactLogo";
import { TailwindLogo } from "@/components/logos/TailwindLogo";
import { TypescriptLogo } from "@/components/logos/TypescriptLogo";


type Tech = {
  name: string;
  icon: React.FC; 
};

export const technologies: Tech[] = [
  { name: "Android", icon: AndroidLogo},
  { name: "Figma", icon: FigmaLogo},
  { name: "React", icon: ReactLogo},
  { name: "IOS", icon: IOSLogo},
  { name: "HTML", icon: HTMLLogo},
  { name: "CSS", icon: CSSLogo},
  { name: "Javascript", icon: JavascriptLogo},
  { name: "Typescript", icon: TypescriptLogo},
  { name: "Next.js", icon: NextJsLogo},
  { name: "Tailwind", icon: TailwindLogo},
  { name: "Flutter", icon: FlutterLogo},
  { name: "Node.js", icon: NodeJsLogo},
  { name: "Mongoose", icon: MongooseLogo},
  { name: "PostgresSQL", icon: PostgResSQLLogo},
  { name: "MongoDB", icon: MongoDBLogo},
];
