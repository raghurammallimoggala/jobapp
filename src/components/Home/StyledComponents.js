import styled from "styled-components";

export const HomeContainer=styled.div`
display:flex;
flex-direction:column;
min-height:100vh;
`;

export const HomePage= styled.div`
flex-grow:1;
background-size:cover;
padding:20px;
@media screen and (min-width:575px){
background-image:url("https://assets.ccbp.in/frontend/react-js/home-sm-bg.png")
}
@media screen and (min-width:576px){
background-image:url("https://assets.ccbp.in/frontend/react-js/home-lg-bg.png")
}
`; 

export const HomePageContainer=styled.div`
max-width:550px;
`;

export const HomeHeading=styled.h1`
font-size:32px;
font-family:"Roboto";
color:#ffffff;
line-height:1.4;
@media screen and (min-width:768px){
font-size:38px;
font-weight:800;
}
@media screen and (min-width:1200px){
font-size:50px;
font-weight:600;
}
`;

export const HomeDescription=styled.p`
font-size:17px;
line-height:1.5;
font-family:"Roboto";
margin-top:25px;
color:#f1f5f9; 
@media screen and (min-width:768px){
font-size:18px;
}
@media screen and (min-width:1200px){
font-size:22px;
}
`;

export const Button=styled.button`
font-size:18px;
color:#f8fafc;
font-family:"Roboto";
outline:none;
border:none;
cursor:pointer;
padding:10px 16px;
margin-top:10px;
border-radius:10px;
background-color:#6366f1; 
@media screen and (min-width:768px){
font-size:15px;
padding:12px 20px

@media screen and (min-width:1200px)
font-size:18px;
padding:14px 22px;
 }
`;