import styled from "styled-components"

export const NavBarContainer=styled.div`
background-color:#272727;
padding-top:15px;
padding-bottom:15px;
@media screen and (min-width:768px){
padding-top:25px;
padding-bottom:25px;
} 
`;

export const NavContainer = styled.div`
display:flex;
align-items:center;
justify-content:space-between;
width:90%;
margin:auto;
`;

export const Img = styled.img`
width:110px;
@media screen and (min-width:768px){
width:130px;
}
`;

export const NavItems = styled.ul`
display:flex;
align-items:center;
gap:25px;
list-style-type:none;
padding-left:0px;
@media screen and (max-width:768px){
margin-left:auto;
}
@media screen and (min-width:768px){
gap:30px;
}
`;

export const ListLg = styled.li`
font-size:19px;
font-family:"Roboto";
font-weight:500;
text-decoration:none;
color:#ffffff;
@media screen and (max-width:768px){
display:none;
}
`;

export const ListSm= styled.li`
text-decration:none;
color:#ffffff;
width:27px;
height:27px;
marign-left:15px;
@media screen and (min-width:768px){
display:none;
}
`;
export const List =styled.li`
display:flex;
flex-direction:column;
list-style-item:none;
`;

export const ButtonSm= styled.button`
margin-left:5px;
background-color:transparent;
cursor:pointer;
outline:none;
border:none;
width:26px;
height:26px;
color:#ffffff;
`;

export const ButtonLg= styled.button`
font-size:18px;
font-family:"Roboto";
font-weight:500;
border:none;
border-radius:3px;
color:#f8fafc;
background-color:#6366f1;
padding:4px 22px;
outline:none;
cursor:pointer;
@media screen and (max-width:768px){
display:none;
}
@media screen and (min-width:768px){
font-size:16px;
padding:6px 24px;
}
`;


 