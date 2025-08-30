import { combineReducers, configureStore } from "@reduxjs/toolkit";
import counterReducer from "./Slices/counterSlice/counterSlice";
import authReducer from "./Slices/AuthSlice/authSlice";
import formReducer from "./Slices/FormSlice/FormSlice";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"; // localStorage
import baseApi from "./api/baseApi";
const rootReducer = combineReducers({
  counter: counterReducer,
  auth: authReducer,
  form: formReducer,
  [baseApi.reducerPath]: baseApi.reducer, // RTK Query
});

// Persist config
const persistConfig = {
  key: "auth",
  storage,
  whitelist: ["auth"], // ✅ only persist auth slice
};

// Persisted reducer
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(baseApi.middleware),
});

// Persistor
export const persistor = persistStore(store);

// Types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
