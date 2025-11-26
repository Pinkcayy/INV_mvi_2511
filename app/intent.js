import { applyStudy, applyRest, applyFun, getCatState } from "./model";

export const moodIntent = {
  studiedALot() {
    applyStudy();
  },

  tookARest() {
    applyRest();
  },

  hadFun() {
    applyFun();
  },

  getState() {
    return getCatState();
  },
};
