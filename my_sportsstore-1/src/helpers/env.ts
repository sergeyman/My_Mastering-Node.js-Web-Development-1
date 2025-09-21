import { Env, getEnvironment } from "../config/environment";

export const isDevelopment = (value: any) => {
  return getEnvironment() === Env.Development;
};
