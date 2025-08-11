import styled from "styled-components"
export const JobItemContainer=styled.div`
  display: flex;
  flex-direction: column;
  background-color: #000000;
  min-height: 100vh;
  width:100vw;
`;

export const JobsDetailsContainer=styled.div`
  width: 90%;
  background-color:#272727;
  margin:30px;
  width:95%;
  align-items: center;
  padding-top: 25px;
  padding-bottom: 40px;
  flex-grow: 1;
@media screen and (min-width: 768px) {
    padding-top: 25px;
}
@media screen and (min-width: 992px) {
    padding-top: 45px;
}
@media screen and (min-width: 1200px) {
    padding-top: 55px;
}
`;
export const JobDetails= styled.div`
  background-color: #272727;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 12px;
  padding-bottom: 25px;
  @media screen and (min-width: 768px) {
    padding: 16px;
    padding-bottom: 35px;
}
`;

export const Img =styled.img`
  width: 70px;
  height: 70px;
`;
export const TitleRatingCard=styled.div`
  display: flex;
  flex-direction: column;
`;
export const JobTitleHeading=styled.h1`
  margin: 0px;
  margin-bottom: 10px;
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 500;
  color: #f8fafc;
`;
export const RatingCard=styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
`;
export const StarIcon=styled.p`
  width: 22px;
  height: 22px;
  color: #fbbf24;
`;
export const Rating=styled.p`
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 500;
  margin: 0px;
  color: #f8fafc;
`;
export const LocationFreelanceCard= styled.div`
  display: flex;
  flex-direction: row;
  justify-content:space-between;
  align-items: center;
  gap: 18px;
`;
export const IconCard=styled.div`   
  display: flex;
  align-items: center;
  gap: 10px;                
`;
export const Icon=styled.p`
  width: 18px;
  height: 18px;
  color: #ffffff;
`;
export const Location=styled.p`
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 500;
  color: #f8fafc;
  margin: 0px;
`;
export const EmploymentType=styled.p`
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 500;
  color: #f8fafc;
  margin: 0px;
`;
export const PackageValue=styled.p`
  margin: 0px;
  margin-left: auto;
  font-size: 20px;
  font-family: 'Roboto';
  font-weight: 500;
  color: #f8fafc;
`;
export const DescriptionContainer= styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const DescriptionHeading=styled.h1`
  font-size: 22px;
  font-family: 'Roboto';
  font-weight: 600;
  color: #ffffff;
  margin: 0px;
`;
export const JobDescription=styled.p`
  font-size: 21px;
  font-family: 'Roboto';
  font-weight: 300;
  color: #ffffff;
  margin: 0px;
  line-height: 1.5;
`;

export const CompanyLink= styled.a`
  display: flex;
  flex-direction:row;
  justify-content:center;
  align-items: center;
  font-size: 16px;
  font-weight: 500;
  color: #6366f1;
  text-decoration: none;
`;
export const VisitIcon=styled.p`
  width:18px;
  height:18px;
  color:#6366f1;
  margin-left:5px;
`
export const SkillHeading=styled.h1`
  font-size: 22px;
  font-weight: 600;
  color: #ffffff;
  font-family: 'Roboto';
  margin: 0px;
@media screen and (min-width: 768px) {
    margin-top: 25px;
}
`;
export const LifeHeading= styled.h1`
  font-size: 19px;
  font-weight: 500;
  color: #ffffff;
  font-family: 'Roboto';
  margin: 0px;
@media screen and (min-width: 768px) {
    margin-top: 25px;
}
`;
export const SkillItems=styled.ul`
  display: flex;
  flex-wrap: wrap;
  padding-left:0px;
  margin-left:0px;
  list-style-type: none;
  @media screen and (min-width:992px){
    width:auto;
    margin-bottom:0;
  }
`;
export const SkillList=styled.li`
  display: flex;
  flex-direction: row; 
  align-items: center;
  justify-content: center;
  text-align: center;
  margin-left:0px;
  margin-bottom:50px;
  width: 30%;
  gap: 10px;
@media screen and (min-width: 992px) {
    gap: 30px;
  }

`;
export const SkillImg=styled.img`
    width: 70px;
    height: 70px;
    margin-bottom: 8px;
`;
export const SkillName=styled.p`
  font-size: 16px;
  font-weight: 500;
  font-family: 'Roboto';
  margin:0px;
  color: #ffffff;
`;
export const LifeContainer=styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  @media screen and (min-width: 768px) {
    flex-direction: row;
    justify-content: space-between;
}
`; 
export const LifeDescription=styled.p`
  font-size: 16px;
  font-weight: 300;
  font-family: 'Roboto';
  color: #ffffff;
  margin: 0;
  line-height: 1.4;
  @media screen and (min-width: 768px) {
    font-size: 19px;
    width: 50%;
    line-height: 1.6;
}
`;
export const LifeImg=styled.img`
  width: 100%;
  max-width: 430px;
  height: 200px;
  @media screen and (min-width:768px){
  width:45%;
  height:200px;
  }
`;
export const SimilarHeading=styled.h1`
  margin-top: 30px;
  font-size: 24px;
  font-weight: 500;
  font-family: 'Roboto';
  color: #ffffff;
`;
export const SimilarItems=styled.ul`
  padding-left: 0;
  list-style-type: none;
  gap: 20px;
  display: flex;
  flex-wrap: wrap;
 @media screen and (min-width: 768px) {
    gap: 25px;
  }
`;
export const LoaderContainer= styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;
export const LogoTitleCard = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
`; 
export const JobFailureContainer=styled.div`
display:flex;
flex-direction:column;
align-items:center;
`;
export const FailureImg=styled.img`
width:350px;
height:300px;
`;
export const FailureHeading=styled.h1`
font-size:30px;
font-family:"Roboto";
color:#000000;
wieght:600;
`;
export const FailureDescription=styled.p`
font-size:20px;
font-family:"Roboto";
color:#000000;
`;
export const Button=styled.button`
  padding: 8px 22px;
  background-color: #4f46e5;
  color: #f8fafc;
  font-family: 'Roboto';
  font-size: 15px;
  border: none;
  border-radius: 3px;
  outline: none;
  cursor: pointer;
`;
export const Separator=styled.hr`
  border-color: #7e858e;
  width:100%;
  border-width:1px;
  margin:0px;
;`
