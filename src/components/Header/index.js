import {Link, Navigate} from "react-router-dom"
import {AiFillHome} from "react-icons/ai"
import {BsFillBriefcaseFill} from "react-icons/bs"
import {FiLogOut} from "react-icons/fi"
import Cookies from "js-cookie"
import {NavBarContainer, NavContainer, Img, NavItems,List, ListLg, ListSm, ButtonSm, ButtonLg} from "./StyledComponents";

const Header=(props)=>{
   const onClickLogout=()=>{
        Cookies.remove("jwt_token")
        Navigate("/login", {replace:true});

    }
    return (
       <NavBarContainer>
        <NavContainer>
            <Link to="/">
            <Img alt="website logo" src="https://assets.ccbp.in/frontend/react-js/logo-img.png "/>
            </Link>
            <NavItems>
                    <Link to="/">
                    <ListLg>
                    Home
                    </ListLg>
                    <ListSm >
                    <AiFillHome/>
                    </ListSm>
                    </Link>
                    <Link to="/jobs">
                       <ListLg> Jobs
                    </ListLg>
                    <ListSm>
                    <BsFillBriefcaseFill/>
                    </ListSm>
                </Link>
                <List>
                    <ButtonSm type="button" onClick={onClickLogout}>
                        <FiLogOut/>
                    </ButtonSm>
                </List>
            </NavItems>
            <ButtonLg type="button" onClick={onClickLogout}>Logout</ButtonLg>
        </NavContainer>
    </NavBarContainer>

)}
export default Header