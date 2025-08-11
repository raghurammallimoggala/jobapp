import {Component} from "react";
import Cookies from "js-cookie";
import {ThreeDots} from "react-loader-spinner";
import SimilarJobCard from "../SimilarJobCard";
import {AiFillStar} from "react-icons/ai";
import {IoLocationSharp} from "react-icons/io5";
import {BsFillBriefcaseFill} from "react-icons/bs";
import {FiExternalLink} from "react-icons/fi";
import Header from "../Header";
import {
    LoaderContainer, 
    JobsDetailsContainer,
    JobDetails,
    LogoTitleCard,
    Img,
    TitleRatingCard,
    RatingCard,
    Rating,
    JobTitleHeading,
    StarIcon,
    LocationFreelanceCard,
    IconCard,
    Icon,
    Location,
    EmploymentType,
    PackageValue,
    DescriptionContainer,
    DescriptionHeading,
    CompanyLink,
    VisitIcon,
    JobDescription,
    SkillHeading,
    SkillItems,
    SkillList,
    SkillImg,
    SkillName,
    LifeHeading,
    LifeImg,
    LifeContainer,
    LifeDescription,
    SimilarHeading,
    SimilarItems,
    JobItemContainer,
    JobFailureContainer,
    FailureImg,
    FailureHeading,
    FailureDescription,
    Button,
    Separator
} from "./StyledComponents";

const apiStatusConstants={
    initial:"INITIAL",
    success:"SUCCESS",
    failure:"FAILURE",
    inProgress:"IN_PROGRESS"
}

class JobItemDetails extends Component{
    state={
        jobDetailsApiStatus:apiStatusConstants.initial,
        jobDetails:{},
        similarJobs:[]
    }

    componentDidMount(){
        this.getJobDetails()
    }
getCamelCasedData=data=>{
 const jobDetails =data.job_details 
 const updateJobDetails={
    companyLogoUrl:jobDetails.company_logo_url,
    companyWebsiteUrl:jobDetails.company_website_url,
    employmentType:jobDetails.employment_type,
    id:jobDetails.id,
    jobDescription:jobDetails.job_description,
    location:jobDetails.location,
    rating:jobDetails.rating,
    title:jobDetails.title,
    packagePerAnnum:jobDetails.package_per_annum,
    skills:jobDetails.skills.map(eachSkill=>({
        key:eachSkill.id,
        imageUrl:eachSkill.image_url,
        name:eachSkill.name
    })),
    lifeAtCompany:{
        description:jobDetails.life_at_company.description,
        imageUrl:jobDetails.life_at_company.image_url
    }

 }
 const similarJobs=data.similar_jobs.map(eachJob=>({
    companyLogoUrl:eachJob.company_logo_url,
    employmentType:eachJob.employment_type,
    id:eachJob.id,
    jobDescription:eachJob.job_description,
    location:eachJob.location,
    rating:eachJob.rating,
    title:eachJob.title
 }))
 return {updateJobDetails, similarJobs}
}

getJobDetails=async()=>{
    this.setState({jobDetailsApiStatus:apiStatusConstants.inProgress}) 
    const id = window.location.pathname.split("/").pop(); 
    const jwtToken=Cookies.get("jwt_token")
    const apiUrl=`https://apis.ccbp.in/jobs/${id}`
    const options={
        method:"GET",
        headers:{
            Authorization:`Bearer ${jwtToken}`,
 
        }
    }
    const response=await fetch(apiUrl, options)
    const data=await response.json() 
    if(response.ok === true){
        const {updateJobDetails, similarJobs}=this.getCamelCasedData(data)
        this.setState({
            jobDetails:updateJobDetails,
            similarJobs,
            jobDetailsApiStatus:apiStatusConstants.success
        })
    }else{
        this.setState({jobDetailsApiStatus:apiStatusConstants.failure})
    }
}

renderLoaderView=()=>(
    <LoaderContainer>
        <ThreeDots height="50" width="50" color="#ffffff"/>
    </LoaderContainer>
)

renderSuccessView=()=>{
    const {jobDetails, similarJobs}=this.state
    const {companyLogoUrl,companyWebsiteUrl, employmentType, jobDescription, skills, lifeAtCompany, location,packagePerAnnum, rating,title}=jobDetails
    return(
        <JobsDetailsContainer>
            <JobDetails>
                <LogoTitleCard>
                    <Img alt="job details company logo" src={companyLogoUrl}/>
                    <TitleRatingCard>
                        <JobTitleHeading>{title}</JobTitleHeading>
                        <RatingCard>
                        <StarIcon><AiFillStar/></StarIcon>
                        <Rating>{rating}</Rating>
                        </RatingCard>
                    </TitleRatingCard>
                </LogoTitleCard>
                <LocationFreelanceCard>
                    <IconCard>
                        <Icon><IoLocationSharp/></Icon>
                        <Location>{location}</Location>
                    </IconCard>
                    <IconCard>
                        <Icon><BsFillBriefcaseFill/></Icon>
                        <EmploymentType>{employmentType}</EmploymentType>
                    </IconCard>
                    <PackageValue>{packagePerAnnum}</PackageValue>
                </LocationFreelanceCard>
                <Separator/>
                <DescriptionContainer>
                    <DescriptionHeading>Description</DescriptionHeading>
                    <CompanyLink href={companyWebsiteUrl}>
                        Visit
                        <VisitIcon><FiExternalLink/></VisitIcon>
                    </CompanyLink>
                </DescriptionContainer>
                <JobDescription>{jobDescription}</JobDescription>
                <SkillHeading>Skills</SkillHeading>
                <SkillItems>
                    {skills.map(eachSkill=>{
                        const {imageUrl, name}=eachSkill
                        return(
                            <SkillList key={name}>
                                <SkillImg alt={name} src={imageUrl}/>
                                <SkillName>{name}</SkillName>
                         </SkillList>
                        )
                    })}
                </SkillItems>
                <LifeHeading>Life at Company</LifeHeading>
                <LifeContainer>
                    <LifeDescription>{lifeAtCompany.description}</LifeDescription>
                    <LifeImg  alt="life at company" src={lifeAtCompany.imageUrl}/>
                </LifeContainer>
                <SimilarHeading>Similar Jobs</SimilarHeading>
                <SimilarItems>
                    {similarJobs.map(eachJob=>(
                        <SimilarJobCard key={eachJob.id} jobDetails={eachJob}/>
                    ))}
                </SimilarItems>
            </JobDetails>
        </JobsDetailsContainer>
    )
}

renderFailureView=()=>(
    <JobFailureContainer>
        <FailureImg alt="failure view" src="https://assets.ccbp.in/frontend/react-js/failure-img.png"/>
        <FailureHeading>Oops! Something Went Wrong</FailureHeading>
        <FailureDescription>We cannot seem to find the page you are looking for</FailureDescription>
        <Button type="button" onClick={()=>this.getJobDetails()}>Retry</Button>
    </JobFailureContainer>
)

renderJobsDetailsPage=()=>{
const {jobDetailsApiStatus}=this.state
switch(jobDetailsApiStatus)
{
    case apiStatusConstants.inProgress:
        return this.renderLoaderView()
    case apiStatusConstants.success:
        return this.renderSuccessView()
    case apiStatusConstants.failure:
        return this.renderFailureView()
    default:
        return null;
}}
    
    render(){
        return(
            <JobItemContainer>
                <Header/>
                {this.renderJobsDetailsPage()}
            </JobItemContainer>
        )
    }
}
export default JobItemDetails