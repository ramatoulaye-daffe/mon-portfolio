import fr from "./fr";
import en from "./en";

export const index = {
    FR : fr,
    EN : en,
};
export type Language=keyof typeof index;