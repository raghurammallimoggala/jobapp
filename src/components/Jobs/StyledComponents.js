import styled from "styled-components"

export const JobsContainer=styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #000000;
`;
    
export const JobsPage=styled.div`
  width: 90%;
  padding-top: 24px;
  padding-bottom: 40px;
  flex-grow: 1;
  @media screen and (min-width: 768px) {
    display: flex;
    gap: 30px;
  }
`;
export const SearchBar=styled.div`
  display: flex;
  height: 35px;
  width: 100%;
  border-radius: 5px;
  border: 1px solid #cbd5e1;
  #largeSearchBar {
  display: none;
}
@media screen and (min-width: 768px) {
    max-width: 430px;
    height: 40px;

  #smallSearchBar {
    display: none;
  }
  #largeSearchBar {
    display: inline-flex;
  }
}
`;
export const SearchIcon=styled.p`
  width: 18px;
  height: 18px;
  color: #f1f5f9;
`;
export const SearchInput=styled.input`
  font-size: 16px;
  font-family: 'Roboto';
  color: #f1f5f9;
  border: none;
  outline: none;
  cursor: pointer;
  padding: 4px 4px 4px 15px;
  background-color: transparent;
  flex-grow: 1;
@media screen and (min-width: 768px) {
    font-size: 18px;
  }
`;

export const SideBar=styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-left:15px;
@media screen and (min-width: 768px) {
    width: 30%;
    max-width: 350px;
    flex-shrink: 0;
`;

export const JobContainer=styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  
`
export const Button=styled.button`
  width: 16%;
  background-color: #272727;
  border: none;
  cursor: pointer;
  outline: none;
`;
export const LoaderContainer=styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 50vh;
  flex-grow: 1;
`;
export const JobsList=styled.ul`
  display: flex;
  flex-direction: column;
  gap: 20px;
  list-style-type: none;
  padding-left: 0px;
  border-radius:15px;
`;
export const NoJobsContainer=styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  margin: auto;
  gap: 15px;
  flex-grow: 1;
  width: 80%;
`;
export const NoJobsHeading=styled.h1`
  margin: 0;
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 22px;
  font-weight: 500;
`;
export const NoJobsDescription=styled.p`
  margin: 0;
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 14px;
  line-height: 1.5;
  font-weight: 300;
`;
export const Img=styled.img`
  width: 100%;
  max-width: 350px;
`;
export const JobsFailureView=styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  margin: auto;
  gap: 15px;
  flex-grow: 1;
  width: 80%;
`;

export const FailureHeading=styled.h1`
  margin: 0;
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 22px;
  font-weight: 500;
  @media screen and (min-width: 768px) {
    font-size: 24px;
  };
  @media screen and (min-width: 1200px) {
    font-size: 34px;
  }
`;

export const FailureDescription=styled.p`
  margin: 0;
  color: #ffffff;
  font-family: 'Roboto';
  font-size: 14px;
  line-height: 1.5;
  font-weight: 300;
  @media screen and (min-width: 768px) {
    font-size: 15px;
  }
`;
export const RetryButton= styled.button`
  font-size: 16px;
  font-family: 'Roboto';
  background-color: #4f46e5;
  color: #ffffff;
  border: none;
  outline: none;
  cursor: pointer;
  padding-top: 5px;
  padding-bottom: 5px;
  padding-left: 10px;
  padding-right: 10px;
  text-align: center;
  border-radius: 5px;
`;
export const Separator=styled.hr`
  border-color: #7e858e;
  width: 100%;
  border-width: 1px;
  margin: 0px;
`;
export const FailureImg=styled.img`
  width: 100%;
  max-width: 350px;
  @media screen and (min-width: 768px) {
    max-width: 430px;
}
  @media screen and (min-width: 1200px) {
    max-width: 430px;
}
`;
export const NoImg=styled.img`
  width: 100%;
  max-width: 350px;
`