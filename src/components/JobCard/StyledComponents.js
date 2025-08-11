import styled from "styled-components";

export const JobCardList=styled.li`
border-radius:15px;
padding:16px;
list-style:none;
text-decoration:none;
background-color:#272727;
width:100%;
@media screen and (min-width:768px){
width:90%;
}
`;
export const LogoTitleCard = styled.div`
display:flex;
gap:10px;
`;
export const Img = styled.img`
width:70px;
height:70px;
`;
export const TitleRatingCard= styled.div`
display:flex;
flex-direction:column;
`;
export const TitleHeading= styled.h1`
font-size:20px;
font-family:"Roboto";
font-weight:500;
margin:0px;
margin-bottom:10px;
color:#f8fafc;
`;
export const RatingCard = styled.div`
display:flex;
flex-direction:row;
align-items:center;
gap:10px;
`;
export const Rating = styled.p`
font-size:20px;
font-family:"Roboto";
font-weight:500;
margin:0px;
color:#f8fafc;
`;
export const SmartIcon = styled.p`
color:#fbbf24;
width:20px;
height:20px;
`;
export const LocationFreelanceCard= styled.div`
display:flex;
justify-content:space-between
align-items:center;
margin-top:12px;
`;
export const IconCard = styled.div`
gap:5px;
display:flex;
align-items:center;
margin-left:5px;
`;
export const Location = styled.p`
font-size:20px;
font-family:"Roboto";
font-weight:500;
margin:0px;
color:#f8fafc;
`;
export const Icon= styled.p`
width:18px;
height:18px;
color:#ffffff;
`;
export const EmploymentType=styled.p`
font-size:20px;
font-family:"Roboto";
font-weight:500;
margin:0px;
color:#f8fafc;
`;
export const Package= styled.p`
font-size:20px;
font-family:"Roboto";
font-weight:500;
color:#f8fafc;
margin:0px;
margin-left:auto;
`;
export const DescriptionHeading= styled.h1`
font-size:22px;
font-family:"Roboto";
font-weight:600;
color:#ffffff;
margin:0px;
`;
export const JobDescription=styled.p`
font-size:16px;
font-family:"Roboto";
font-weight:300;
color:#ffffff;
margin:0px;
line-height:1.5;
`;
export const Separator=styled.hr`
border-color:#7e858e;
width:100%;
border-width:1px;
margin:0px;
`