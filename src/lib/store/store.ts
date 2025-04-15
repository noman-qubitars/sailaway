import { configureStore } from "@reduxjs/toolkit";
import SignupReducer from "@/lib/features/auth/signup/signupslice";
import SigninReducer from "@/lib/features/auth/signin/signinslice"

export const makeStore = () => {
  return configureStore({
    reducer: {
      signup: SignupReducer,
      signin: SigninReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false,
      }),
  });
};


export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];