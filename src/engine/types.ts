export interface Fighter {
  name: string;
  color: string;
  hp: number;
  speed: number;
  radius: number;
  dmg: number;
  rage: number;
  crit: number;
  dodge: number;
  stunEvery: number;
  mirror: boolean;
  img: string | null;
  wins: number;
  ab1: string;
  ab2: string;
  weapon: string;
  wimg: string | null;
  wScale: number;
  wRot: number;
  wDist: number;
  [extra: string]: any;
}
