import { useEffect, useState } from "react"
import { useLoading } from "../contexts/LoadingContext";
import axios from "axios";
import { Link, useParams } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";

export default function ProjectPage() {

    // recupero l'id dall'url
    const { id } = useParams();

    // stato per memorizzare il progetto singolo
    const [project, setProject] = useState([]);
    const { setIsLoading } = useLoading();

    // funzione per restituire il progetto singolo dall'API
    function fetchProject() {
        console.log("Ricevo il progetto...");
        setIsLoading(true)

        axios.get(`${import.meta.env.VITE_API_URL}/${id}`)
            .then(res => {
                const { data } = res.data;
                // console.log(data);

                setProject(data);
            })
            .catch(error => { console.log(error) })
            .then(() => { setIsLoading(false) })
    }

    // effetto per recuperare i progetti al montaggio del componente
    useEffect(fetchProject, []);


    return (
        <>
            {/* titolo */}
            <h1>{project.name}</h1>

            {/* elenco delle varie tecnologie */}
            <div className="d-flex flex-wrap gap-1 mt-2 mb-4">
                {project.technologies
                    &&
                    project.technologies.map((tec) =>
                        <span key={tec.id} className="badge border" style={{ backgroundColor: tec.color }} >{tec.name}</span>
                    )}
            </div >

            {/* dettagli del progetto */}
            {project.id
                &&
                <ProjectCard project={project} isDetail={true} />
            }

            {/* link per tornare ai progetti */}
            <Link to={"/"} className="btn btn-outline-primary">Torna ai Progetti</Link>
        </>
    )
}