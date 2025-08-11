import styled from "styled-components"

export const ProfileDetaileContainer=styled.div`
background-image:url("https://assets.ccbp.in/frontend/react-js/profile-bg.png");
background-size:cover;
border-radius:30px 30px 15px 15px;
height:180px;
padding:20px;
@media screen and (min-width:768px){
height:200px;
}
`;
export const ProfileContainer=styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  height: auto;
  background-color: transparent;
`;
export const Img=styled.img`
width:65px;
height:60px;
`;
export const ProfileHeading=styled.h1`
font-size:22px;
font-family:"Roboto";
font-weight:500;
color:#6366f1;
margin-top:5px;
margin-bottom:0px;
`;
export const ProfileDescription=styled.p`
font-size:18px;
font-family:"Roboto";
color:#272727;
line-height:1.5;
`;
export const ProfileFailureContainer=styled.div`
display:flex;
justify-content:center;
align-items:center;
height:180px;
@media screen and (min-width:768px){
height:200px;
}
`;
export const Button=styled.button`
font-size:15px;
font-family:"Roboto";
border:none;
border-radius:3px;
cursor:pointer;
outline:none;
color:#f8fafc;
background-color:#4f46e5;
padding:8px 22px;
@media screen and (min-width:768px){
padding:8px 26px; 
}
`;
export const LoaderContainer=styled.div`
display:flex;
align-items:center;
`;