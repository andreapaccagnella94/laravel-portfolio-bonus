import { Outlet } from "react-router-dom";
import Header from "../components/Header"
// importo solo una volta la hook del Loading
import { useLoading } from "../contexts/LoadingContext";
import Loading from "../components/Loading"

export default function DefaultLayout() {

    // destrutturo la hook
    const { loading } = useLoading();

    return (
        <>
            <Header />
            {loading && <Loading />}
            <main>
                <div className="container mt-4">
                    <Outlet />
                </div>
            </main>

        </>
    )
}