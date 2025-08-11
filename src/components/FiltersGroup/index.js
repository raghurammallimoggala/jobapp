import {FilterGroupContainer, FilterListItem, FilterItemList, FilterHeading,FilterLabel,CheckBoxInput, Separator} from "./StyledComponents";
const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]
const FiltersGroup=(props)=>{
  const { updateEmploymentTypeChecked, updateSalaryRangeId, activeSalaryRangeId } = props;
   const renderEmploymentTypeList=()=>(
    employmentTypesList.map((eachType) =>{
        const updateEmployList=()=>
            updateEmploymentTypeChecked(eachType.employmentTypeId)
            return(
                <FilterListItem key={eachType.employmentTypeId}>
                    <CheckBoxInput type="checkbox"
                    id={eachType.employmentTypeId}
                    onChange={updateEmployList}/>
                    <FilterLabel htmlFor={eachType.employmentTypeId}>{eachType.label}</FilterLabel>
                </FilterListItem>
            )
        })
      )

  const renderSalaryRangeList=()=>(
    salaryRangesList.map((eachSalary) =>{
        const updateSalaryList=()=>
            updateSalaryRangeId(eachSalary.salaryRangeId)
        const isChecked= eachSalary.salaryRangeId === activeSalaryRangeId
            return(
                <FilterListItem key={eachSalary.salaryRangeId}>
                    <CheckBoxInput type="radio"
                    id={eachSalary.salaryRangeId}
                    onChange={updateSalaryList}
                    checked={isChecked}/>
                    <FilterLabel htmlFor={eachSalary.salaryRangeId}>{eachSalary.label}</FilterLabel>
                </FilterListItem>
            )
        })
      )

   const renderTypeOfEmployment=()=>(
    <>
    <FilterHeading>Type of Employment</FilterHeading>
    <FilterItemList>
        {renderEmploymentTypeList()}
    </FilterItemList>

    </>
   )

   const renderTypeOfSalaryRange=()=>(
  <>
  <FilterHeading>Salary Range</FilterHeading>
  <FilterItemList>{renderSalaryRangeList()}</FilterItemList>
  </>

   )

        return(
            <FilterGroupContainer>
                {renderTypeOfEmployment()}
                <Separator/>
                {renderTypeOfSalaryRange()}
            </FilterGroupContainer>
        )
    
}
export default FiltersGroup 