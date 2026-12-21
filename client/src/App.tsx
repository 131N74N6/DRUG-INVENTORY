import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import SignIn from "./auths/SignIn";
import Drugs from "./drugs/Drugs";
import Me from "./auths/Me";
import Transactions from "./transactions/Transactions";
import Carts from "./carts/Carts";
import SignUp from "./auths/SignUp";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnMount: false,
            refetchOnWindowFocus: false,
            staleTime: Infinity
        }
    }
});

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<SignIn/>} />
                    <Route path="/add-user" element={<SignUp/>} />
                    <Route path="/carts" element={<Carts/>} />
                    <Route path="/drugs" element={<Drugs/>} />
                    <Route path="/me" element={<Me/>} />
                    <Route path="/transactions" element={<Transactions/>} />
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
    );
}