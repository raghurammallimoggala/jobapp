import styled from "styled-components" 

export const LoginContainer =styled.div`
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  min-height:100vh;
  background-color:#000000;
`;
export const Form= styled.form`
display:flex;
flex-direction:column;
align-items:center;
background-color:#272727;
width:90%;
max-width:430px;
padding:20px;
gap:20px;
border-radius:8px;
@media screen and (min-width:768px){
    padding:40px;
}
`;

export const Img= styled.img`
width:120px;
align-self:center;
margin-bottom:20px;
@media screen and (min-width:768px){
    width: 150px;
    margin-bottom: 30px;
}
`;

export const Button= styled.button`
width:100%;
font-family:"Roboto";
font-size:18px;
font-weight:600;
color:#f8fafc;
background-color:#6366f1;
height:40px;
border-radius:10px;
cursor:pointer;
outline:none;
border:none;
`;
export const ErrorMsg= styled.p`
font-size:13px;
font-family:"Roboto";
margin-top:2px;
margin-left:4px;
color:#ff0b37;
`;
export const Input=styled.input`
font-family:"Roboto";
font-size:15px;
font-weight:600;
border:1px solid #64748b;
cursor:pointer;
outline:none;
background-color:"transparent"
color:#f8fafc;
border-radius:3px;
flex-grow:1;
height:40px;
padding:5px 5px 5px 15px;
margin-top:6px;
`;

export const Label=styled.label`
font-family:"Roboto";
font-size:15px;
font-weight:600;
color:#f8fafc;
margin-left:2px;
`;

export const Container=styled.div`
display:flex;
flex-direction:column;
width:100%;
`;