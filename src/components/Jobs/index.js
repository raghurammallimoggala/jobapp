import {Component} from "react";
import Cookies from "js-cookie";
import {ThreeDots} from "react-loader-spinner";
import Header from "../Header";
import FiltersGroup from "../FiltersGroup";
import ProfileDetails from "../ProfileDetails";
import JobCard from "../JobCard";
import {BsSearch} from "react-icons/bs";
import {JobsContainer,
    JobsPage,
    SearchBar, 
    SearchIcon,
    SearchInput,
    SideBar,
    Button,
    LoaderContainer,
    JobsList,
    NoJobsContainer,
    NoJobsHeading,
    NoJobsDescription,
    JobsFailureView,
    FailureHeading,
    FailureDescription,
    RetryButton,
    Separator,
    FailureImg,
    NoImg,
    JobContainer
} from "./StyledComponents";

const apiStatusConstants = {
    initial: "INITIAL",
    success: "SUCCESS",
    failure: "FAILURE",
    inProgress:"IN_PROGRESS"
};

class Jobs extends Component{
    state={
    profileDetails: {},
    jobsList: [],
    profileApiStatus: apiStatusConstants.initial,
    jobsApiStatus: apiStatusConstants.initial,
    searchInput: '',
    activeSalaryRangeId: '',
    employmentTypeChecked: [],

    }

    componentDidMount(){
        this.getProfileDetails();
        this.getJobs();
    }

    getJobs=async()=>{
        this.setState({jobsApiStatus:apiStatusConstants.inProgress})
        const {activeSalaryRangeId, employmentTypeChecked, searchInput}=this.state
        const employmentType=employmentTypeChecked.join(",")
        const jwtToken=Cookies.get("jwt_token") 
        const apiUrl=`https://apis.ccbp.in/jobs?employment_type=${employmentType}&minimum_package=${activeSalaryRangeId}&search=${searchInput}`
        const options={
            method:"GET",
            headers:{
                Authorization:`Bearer ${jwtToken}`
            }
        }
        const response=await fetch(apiUrl,options)
        const data=await response.json()  
        if (response.ok === true){
            const {jobs}=data 
            const updateData=jobs.map(eachJobs=>({
                companyLogoUrl:eachJobs.company_logo_url,
                employmentType:eachJobs.employment_type,
                id:eachJobs.id,
                jobDescription:eachJobs.job_description,
                location:eachJobs.location,
                packagePerAnnum:eachJobs.package_per_annum,
                rating:eachJobs.rating,
                title:eachJobs.title
            }))
            this.setState({
                jobsList:updateData,
                jobsApiStatus:apiStatusConstants.success
            })
        }else{
            this.setState({
                jobsApiStatus:apiStatusConstants.failure
            })
        }

    }

    getProfileDetails=async()=>{
        this.setState({profileApiStatus:apiStatusConstants.inProgress})
        const jwtToken=Cookies.get("jwt_token")
        const apiUrl="https://apis.ccbp.in/profile"
        const options={
            method:"GET",
            headers:{
                Authorization:`Bearer ${jwtToken}`
            }
        }
        const response=await fetch(apiUrl, options)
        const data=await response.json()
        if (response.ok === true){
            const profileDetails=data.profile_details
            const updateData={
                name:profileDetails.name,
                profileImageUrl:profileDetails.profile_image_url,
                shortBio:profileDetails.short_bio
            }
            this.setState({
                profileDetails:updateData,
                profileApiStatus:apiStatusConstants.success
            })
        }else{
            this.setState({
                profileApiStatus:apiStatusConstants.failure
            })
        }
    }

    updateEmploymentTypeChecked=(typeId)=>{
        const {employmentTypeChecked}=this.state
        let updateList=employmentTypeChecked
        if(employmentTypeChecked.includes(typeId)){
            updateList=employmentTypeChecked.filter(eachType=>eachType !== typeId)

        }else{
            updateList=[...updateList, typeId]
        }
        this.setState({empolymentTypeChecked:updateList}, this.getJobs)

    }

    updateSalaryRangeId=(activeSalaryRangeId)=>(
        this.setState({activeSalaryRangeId}, this.getJobs)
    )

    renderSideBar=()=>{
        const {profileDetails,
            activeSalaryRangeId,
            profileApiStatus,
            employmentTypeChecked
        }=this.state
        return (
            <SideBar>
                {this.renderSearchBar("smallSearchBar")}
                <ProfileDetails 
                    profileDetails={profileDetails} 
                    profileApiStatus={profileApiStatus} 
                    getProfileDetails={this.getProfileDetails}/>
                <Separator/>
                <FiltersGroup
                    activeSalaryRangeId={activeSalaryRangeId}
                    employmentTypeChecked={employmentTypeChecked}
                    updateSalaryRangeId={this.updateSalaryRangeId}
                    updateEmploymentTypeChecked={this.updateEmploymentTypeChecked}
                />
            </SideBar>
        )
    }

    renderSearchBar=searchBarId=>{
        const {searchInput}=this.state
        return (
            <SearchBar id={searchBarId}>
            <SearchInput
            type="search"
            placeholder="Search"
            value={searchInput}
            onChange={e=>this.setState({searchInput:e.target.value})}/>
            <Button type="button"
            data-testid="searchButton"
            onClick={()=> this.getJobs()}>
                <SearchIcon><BsSearch/></SearchIcon>
            </Button>
            </SearchBar>
        )
    }

    renderNoJobsView=()=>(
        <NoJobsContainer>
            <NoImg alt ="no jobs" src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"/>
            <NoJobsHeading>No Jobs Found</NoJobsHeading>
            <NoJobsDescription>We could not find any jobs. Try other filters.</NoJobsDescription>
        </NoJobsContainer>
    )

    renderLoaderView=()=>(
        <LoaderContainer data-testid="loader">
            <ThreeDots color="#ffffff" height="50" width="50"/>
        </LoaderContainer>
    )

   renderJobsList=()=>{
    const {jobsList}=this.state
    return(
        <>
        {jobsList.length > 0 ?(
            <JobsList>
                {jobsList.map(eachJob=>(
                    <JobCard key={eachJob.id} jobsDetails={eachJob}/>
                ))}
            </JobsList>
        ):(
            this.renderNoJobsView()
        )}
        </>
    )
   }

   renderFailureView=()=>(
    <JobsFailureView>
        <FailureImg alt="failure view" src="https://assets.ccbp.in/frontend/react-js/failure-img.png"/>
        <FailureHeading>Oops! Something Went Wrong</FailureHeading>
        <FailureDescription>We cannot seem to find the page you are looking for</FailureDescription>
        <RetryButton type="button" onClick={()=>this.getJobs()}>
            Retry
        </RetryButton>
    </JobsFailureView>
   )

    renderJobsBasedOnApiStatus=()=>{
        const {jobsApiStatus}=this.state

        switch(jobsApiStatus){
            case apiStatusConstants.inProgress:
                return  this.renderLoaderView()
            case apiStatusConstants.success:
                return  this.renderJobsList()
            case apiStatusConstants.failure:
                return this.renderFailureView()
            default:
                return null 
        }
    }
    render(){
        return(
            <JobsContainer>
                <Header/>
                <JobsPage>
                    {this.renderSideBar()}
                    <JobContainer>
                        {this.renderSearchBar("largeSearchBar")}
                        {this.renderJobsBasedOnApiStatus()}
                    </JobContainer>
                </JobsPage>
            </JobsContainer>
        )
    }
}
export default Jobs 