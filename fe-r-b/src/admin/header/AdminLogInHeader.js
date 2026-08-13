function AdminLogInHeader(){
    return(
    <>                    
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid">
                <a className="navbar-brand" href="/admin/login">Gaming Club - Admin</a>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" 
                    data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav">
                        <li className="nav-item"><a className="nav-link" href="/admin/login">login</a></li>
                    </ul>
                </div>
                <div className="d-flex">   
                    &nbsp;
                </div>
            </div>
        </nav>
    </>);

}

export default AdminLogInHeader;