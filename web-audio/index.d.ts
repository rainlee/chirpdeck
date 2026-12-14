export type Sound = "coin-soft" | "coin-mid" | "coin-high" | "button-in" | "button-out" | "menu-open" | "hop" | "heal" | "hint" | "unlock" | "invalid" | "stage-clear";
export const sounds: readonly Sound[];
export function createPlayer(options?: {volume?:number; voices?:number; context?:AudioContext}): {
  play(name:Sound):Promise<void>;
  unlock():Promise<void>;
  setVolume(value:number):void;
  stop():void;
  close():Promise<void>;
};
