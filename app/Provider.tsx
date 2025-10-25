'use client'
import React, { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "../redux/store";
import { SessionProvider } from "next-auth/react";
import { useLoadUserQuery } from "@/redux/features/api/apiSlice";
import Loader from "./components/Loader/Loader";

interface ProvidersProps {  
    children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
    return (
        <SessionProvider>
            <Provider store={store}>
                <CustomLoader>
                    {children}
                </CustomLoader>
            </Provider>
        </SessionProvider>
    );
}

const CustomLoader: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { isLoading } = useLoadUserQuery({});
  
  return (
    <>
      {isLoading ? <Loader /> : children}
    </>
  );
};