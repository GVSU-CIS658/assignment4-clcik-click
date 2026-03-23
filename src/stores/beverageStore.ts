import { defineStore } from "pinia";
import temperatures from "../data/temperatures.json";
import bases from "../data/bases.json";
import syrups from "../data/syrups.json";
import creamers from "../data/creamers.json";
import { BaseBeverageType } from "../types/beverage";
import { CreamerType, SyrupType } from "./beverage";

export const useBeverageStore = defineStore("BeverageStore", {
  state: () => ({
    temps: temperatures as [],
    currentTemp: temperatures[0],
    bases: bases as BaseBeverageType[],
    currentBase: bases[0] as BaseBeverageType,
    syrups: syrups as SyrupType[],
    currentSyrup: syrups[0] as SyrupType,
    creamers: creamers as CreamerType[],
    currentCreamer: creamers[0] as CreamerType,
  }),

  actions: {
    makeBeverage() {},
    showBeverage() {},
  },
  persist: true,
});
