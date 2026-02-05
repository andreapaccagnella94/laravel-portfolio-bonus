import { useEffect, useState } from "react"
import { useContext } from "react";
import axios from "axios";
import GlobalContext from "../contexts/GlobalContext";
import ProjectCard from "../components/ProjectCard";

export default function HomePage() {

    // stato per memorizzare i progetti
    const [projects, setProjects] = useState([]);
    const { setIsLoading } = useContext(GlobalContext);

    // funzione per restituire i progetti presi dall'API
    function fetchProject() {
        console.log("Ricevo i progetti...")
        setIsLoading(true)

        axios.get(`${import.meta.env.VITE_API_URL}`)
            .then(res => {
                const { data } = res.data
                // console.log(data)
                setProjects(data)
            })
            .catch(error => { console.log(error) })
            .then(() => { setIsLoading(false) })

    }

    // funzione per renderizzare i progetti
    function renderProject() {
        return projects.map((project) =>
            <ProjectCard key={project.id} project={project} isDetail={false} />)
    }

    // effetto per recuperare i progetti al montaggio del componente
    useEffect(fetchProject, []);

    return (
        <>
            <h1 className="text-primary">I progetti di Andrea Paccagnella</h1>
            <section>
                <h2><i>Progetti in aggiornamente sempre</i></h2>
                {renderProject()}
            </section>
        </>
    )
}