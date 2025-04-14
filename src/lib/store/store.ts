import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/lib/features/auth/authslice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      user: authReducer,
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