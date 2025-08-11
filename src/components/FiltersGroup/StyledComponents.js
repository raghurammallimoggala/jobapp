import styled from "styled-components"

export const FilterGroupContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-bottom: 30px;
`;
export const FilterListItem = styled.li`
  display: flex;
  align-items: center;
`;
export const FilterHeading= styled.h1`
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 20px;
  color: #f8fafc;
  margin-top: 0px;
`;
export const FilterLabel=styled.label`
  font-size: 18px;
  font-family: 'Roboto';
  font-weight: 400;
  margin-left: 16px;
  color: #f1f5f9;
`;
export const FilterItemList =styled.ul`
  display: flex;
  flex-direction: column;
  list-style-type: none;
  gap: 20px;
  padding-left: 0px;
  margin: 0px;
`;
export const CheckBoxInput= styled.input`
  height: 15px;
  width: 15px;
  outline: none;
  cursor: pointer;
`;
export const Separator=styled.hr`
  color:#ffffff;
  border: none;
  height: 1px;
`;    