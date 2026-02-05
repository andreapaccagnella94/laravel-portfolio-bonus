import { Link } from "react-router-dom";

export default function ProjectCard({ project, isDetail }) {

    const isDetailProject = isDetail || false;

    // destrutturo 
    const { id, name, cliente, periodo, riassunto, type, create_at } = project;

    // recupero la data di creazione livello db

    function formatDate() {
        const date = new Date(create_at);
        let day = date.getDate();
        let month = date.getMonth();
        const year = date.getFullYear();
        const hours = date.getHours();
        const minutes = date.getMinutes();
        const seconds = date.getSeconds();

        if (day < 10) day = "0" + day;
        if (month < 10) month = "0" + month;

        return `${day}/${month}/${year} alle ${hours}:${minutes}:${seconds}`
    }

    function getAbstract() {
        const abstract = riassunto.slice(0, 199)
        return abstract + "...";
    }

    return (
        <>
            <div className="col-12">
                <div className="card my-5 h-100">
                    <div className="card-body">
                        {!isDetailProject
                            &&
                            <h5 className="card-title">{name}</h5>
                        }
                        <div className="type-name">
                            <strong>Tipo :</strong> {type.name}
                        </div>
                        <p className="card-text">
                            {isDetailProject
                                ? riassunto
                                : getAbstract()
                            }
                        </p>
                        {!isDetailProject
                            ?
                            <Link to={`/project/${id}`} className="btn btn-outline-primary">
                                Leggi
                            </Link>
                            :
                            <div className="">
                                <address><em>Per {cliente} iniziato <time datetime="">{formatDate()}</time></em></address>
                            </div>
                        }
                    </div>
                </div>
            </div>

        </>
    )
}