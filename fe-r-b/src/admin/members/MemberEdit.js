import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

import AdminLoggedInHeader from "../header/AdminLoggedInHeader";
import adminAppService from '../../services/AdminAppService';

function MemberEdit() {
    const initMember = {
        name:"", 
        phone_number:"", 
        wallet_balance:0.0, 
        password:""
    };
    const [member, setMember] = useState(initMember);
    const params = useParams();
    const navigate = useNavigate();

    const callToReadMemberById = async function () {
        const axiosResponse = await adminAppService.readOneMember(params.id);
        const json = axiosResponse.data;

        setMember(json.data);
    }

    useEffect(() => {
        callToReadMemberById();
    }, []);

    const onTextChange = function (event) {
        const changedMember = { ...member };
        changedMember[event.target.id] = event.target.value;
        setMember(changedMember);
    }

    


    return (
        <>  <AdminLoggedInHeader />
            <div>
                <a href="/admin/members/list" className="btn btn-light">&lt;&lt;Go Back</a>
                <h3>Edit Members</h3>

                <div class="container">
                    <div className="form-group">
                        <label htmlFor="name">member name</label>
                        <input type="text" className="form-control"
                            id="name" aria-describedby="nameHelp" placeholder="Enter member name"
                            value={member.name} onChange={onTextChange} />
                        <small id="nameHelp" className="form-text text-muted">Please enter name.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone_number">phone_number</label>
                        <input type="text" className="form-control"
                            id="phone_number" aria-describedby="phone_numberHelp" placeholder="Enter phone_number"
                            value={member.phone_number} onChange={onTextChange} />
                        <small id="phone_numberHelp" className="form-text text-muted">Please enter phone_number.</small>
                    </div>
                    <div className="form-group">
                        <label htmlFor="password">password</label>
                        <input type="password" className="form-control"
                            id="password" aria-describedby="passwordHelp" placeholder="Enter password"
                            value={member.password} onChange={onTextChange} />
                        <small id="passwordHelp" className="form-text text-muted">Please enter password.</small>
                    </div>
                    <div className="form-group">
                        <label>balance:{member.wallet_balance}</label>
                    </div>


                    
                </div>
            </div>
        </>
    );
}

export default MemberEdit;