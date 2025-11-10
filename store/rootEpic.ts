import { combineEpics } from "redux-observable";
import { authEpic } from "@/store/epics/auth.epic";
import { productsEpic } from "@/store/epics/products.epic";

export const rootEpic = combineEpics(authEpic, productsEpic);
